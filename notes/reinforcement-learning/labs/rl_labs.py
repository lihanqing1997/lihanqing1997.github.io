"""Six experiments for https://lihanqing1997.github.io/notes/reinforcement-learning/
Python >= 3.9, NumPy >= 1.22. Run python rl_labs.py --help for options.
Each CSV row records a checkpoint. Compare methods within a lab and metric.
"""
import argparse
import csv
import math
import sys

import numpy as np


def grid(seed, args):
    """Lab 1. Terminal payoff on entry. The wall and terminal have zero value."""
    goal, wall, gamma = 4, 7, .9
    states = [i for i in range(20) if i not in (wall, goal)]
    transition = np.zeros((20, 4), dtype=int)
    for i in states:
        r, c = divmod(i, 5)
        for a, (dr, dc) in enumerate([(-1, 0), (0, 1), (1, 0), (0, -1)]):
            j = (r+dr)*5+c+dc
            ok = 0 <= r+dr < 4 and 0 <= c+dc < 5 and j != wall
            transition[i, a] = j if ok else i
    transition[[wall, goal]] = wall
    reward = (transition == goal).astype(float)

    def q(v):
        return reward + gamma*v[transition]

    v = np.zeros(20)
    for k in range(1, 100):
        w = q(v).max(axis=1)
        yield "value iteration", k, "lower left value", w[15]
        if np.max(abs(w-v)) < 1e-11:
            break
        v = w
    # Exact evaluation, keeping the incumbent when tied.
    pi = np.random.default_rng(seed).integers(4, size=20)
    idx = np.arange(20)
    for k in range(1, 100):
        P = np.eye(20)[transition[idx, pi]]
        u = np.linalg.solve(np.eye(20)-gamma*P, reward[idx, pi])
        yield "policy iteration", k, "lower left value", u[15]
        choices = q(u)
        improve = choices.max(axis=1) > choices[idx, pi] + 1e-10
        if not improve.any():
            break
        pi[improve] = choices.argmax(axis=1)[improve]
    assert np.allclose(u, w) and np.isclose(w[15], gamma**6)


def walk(seed, args):
    """Lab 2. All methods receive exactly the same sampled episodes."""
    rng = np.random.default_rng(seed)
    g, alpha, lam = .95, args.alpha, args.trace
    P = .5*(np.eye(5, k=1)+np.eye(5, k=-1))
    truth = np.linalg.solve(np.eye(5)-g*P, [0, 0, 0, 0, .5])
    V = np.zeros((3, 7))
    for epoch in range(1, 101):
        s, trajectory, e = 3, [], np.zeros(7)
        while 0 < s < 6:
            t = s + (1 if rng.random() >= .5 else -1)
            r = float(t == 6)
            trajectory.append((s, r))
            V[0, s] += alpha*(r + g*V[0, t] - V[0, s])
            e *= g*lam
            e[s] += 1
            V[2] += alpha*(r + g*V[2, t] - V[2, s])*e
            s = t
        G, labels = 0., []
        for s, r in reversed(trajectory):
            G = r + g*G
            labels.append((s, G))
        for s, G in reversed(labels):
            V[1, s] += alpha*(G - V[1, s])
        if lam == 0:
            assert np.allclose(V[0], V[2])
        for name, v in zip(("TD(0)", "every-visit MC", "TD(lambda)"), V):
            yield name, epoch, "RMSE", np.sqrt(np.mean((truth-v[1:6])**2))


def cliff(seed, args):
    """Lab 3. Falling costs 100 and returns to the start without ending a run."""
    start, goal = 36, 47
    for method in ("SARSA", "Q-learning", "Double Q"):
        rng = np.random.default_rng(seed)
        coin = np.random.default_rng(seed+101)
        Q = np.zeros((2, 48, 4))

        def choose(s, eps):
            values = Q[0, s]+Q[1, s]
            if rng.random() < eps:
                return rng.integers(4)
            return rng.choice(np.flatnonzero(values == values.max()))

        def step(s, a):
            r, c = divmod(s, 12)
            dr, dc = [(-1, 0), (0, 1), (1, 0), (0, -1)][a]
            t = 12*min(3, max(0, r+dr)) + min(11, max(0, c+dc))
            return (start, -100) if start < t < goal else (t, -1)

        for ep in range(1, 501):
            s, ret = start, 0
            a = choose(s, args.epsilon)
            for _ in range(1000):
                t, r = step(s, a)
                ret += r
                # SARSA must carry its sampled next action into the next step.
                b = choose(t, args.epsilon) if t != goal else 0
                j = int(coin.integers(2)) if method == "Double Q" else 0
                if method == "SARSA":
                    continuation = Q[0, t, b]
                elif method == "Q-learning":
                    continuation = Q[0, t].max()
                else:
                    continuation = Q[1-j, t, Q[j, t].argmax()]
                Q[j, s, a] += .5*(r + continuation - Q[j, s, a])
                s, a = t, b
                if s == goal:
                    break
            yield method, ep, "behavior return (cap 1000)", ret
            if ep % 25 == 0:
                s, total = start, 0
                for _ in range(1000):
                    s, r = step(s, Q[:, s].sum(axis=0).argmax())
                    total += r
                    if s == goal:
                        break
                yield method, ep, "greedy return (cap 1000)", total


def cart_step(s, action):
    """Ideal uniform pole, frictionless cart, explicit Euler integration.
    See Florian, Correct equations for the dynamics of the cart-pole system.
    Independent teaching simulation, with a separate evaluation horizon.
    """
    x, v, angle, omega = s
    si, co = math.sin(angle), math.cos(angle)
    # Solve the coupled accelerations after eliminating cart acceleration.
    free = ((20*action-10) + .05*omega**2*si)/1.1
    angular = (9.8*si-co*free)/(.5*(4/3-.1*co**2/1.1))
    linear = free - .05*co*angular/1.1
    u = s+.02*np.array([v, linear, omega, angular])
    return u, abs(u[0]) > 2.4 or abs(u[2]) > math.pi/15


def dqn(seed, args):
    """Lab 4. A two-hidden-layer ReLU network, stepwise Adam and replay."""
    rng = np.random.default_rng(seed)
    test = np.random.default_rng(seed+1000).uniform(-.05, .05, (12, 4))
    shape = (4, 32, 32, 2)
    params = []
    for a, b in zip(shape, shape[1:]):
        params.extend([rng.normal(0, np.sqrt(2/a), (a,b)), np.zeros(b)])
    target = [w.copy() for w in params]
    m, v = ([np.zeros_like(w) for w in params] for _ in range(2))

    def net(x, w):
        h = np.maximum(0, x @ w[0]+w[1])
        z = np.maximum(0, h @ w[2]+w[3])
        return h, z, z @ w[4]+w[5]

    def evaluate():
        lengths = []
        for state in test:
            for k in range(1, 201):
                state, done = cart_step(state, int(net(state, params)[2].argmax()))
                if done:
                    break
            lengths.append(k)
        return np.mean(lengths)

    yield "DQN", 0, "mean test length", evaluate()
    capacity, batch = 10000, 64
    X, Z = np.zeros((capacity, 4)), np.zeros((capacity, 4))
    A, D = np.zeros(capacity, dtype=int), np.zeros(capacity)
    s = rng.uniform(-.05, .05, 4)
    age, updates = 0, 0
    idx = np.arange(batch)
    for t in range(1, args.steps+1):
        eps = max(.05, 1-t/6000)
        a = int(rng.integers(2) if rng.random() < eps else net(s, params)[2].argmax())
        u, done = cart_step(s, a)
        age += 1
        j = (t-1) % capacity
        X[j], A[j], Z[j], D[j] = s, a, u, done
        # A data cutoff resets collection but keeps the pre-reset successor.
        if done or age == 200:
            age, s = 0, rng.uniform(-.05, .05, 4)
        else:
            s = u
        if t >= 256:
            updates += 1
            ids = (rng.integers(min(t, capacity), size=batch) if not args.recent
                   else (j-np.arange(batch)) % capacity)
            x, act = X[ids], A[ids]
            y = 1 + .99*(1-D[ids])*net(Z[ids], target)[2].max(axis=1)
            h, z, q = net(x, params)
            dq = np.zeros_like(q)
            dq[idx, act] = (q[idx, act]-y)/batch
            dz = (dq @ params[4].T)*(z > 0)
            dh = (dz @ params[2].T)*(h > 0)
            grads = [x.T@dh, dh.sum(0), h.T@dz, dz.sum(0), z.T@dq, dq.sum(0)]
            for k, grad in enumerate(grads):
                m[k] = .9*m[k]+.1*grad
                v[k] = .999*v[k]+.001*grad**2
                params[k] -= .001*(m[k]/(1-.9**updates))/(np.sqrt(v[k]/(1-.999**updates))+1e-8)
            if updates % args.copy == 0:
                target = [w.copy() for w in params]
        if t % 1000 == 0 or t == args.steps:
            assert all(np.isfinite(w).all() for w in params)
            yield "DQN", t, "mean test length", evaluate()


def sigmoid(x):
    return 1/(1+np.exp(-np.clip(x, -60, 60)))


def policy(seed, args):
    """Lab 5. A two-step MDP with exact evaluation. State 0 branches to 1 or 2.
    At state 1 action zero pays 1. At state 2 action one pays 2. Otherwise zero.
    All algorithms use gamma=1, a finite horizon and a frozen batch of episodes.
    """
    for method in ("REINFORCE", "actor-critic", "PPO"):
        rng = np.random.default_rng(seed)
        theta, value = np.zeros(3), np.zeros(3)
        B = 32
        for k in range(81):
            p = sigmoid(theta)
            J = (1-p[0])*(1-p[1]) + 2*p[0]*p[2]
            yield method, k*B, "exact expected return", J
            if k == 80:
                break
            a = (rng.random(B) < p[0]).astype(int)
            next_s = 1+a
            b = (rng.random(B) < p[next_s]).astype(int)
            reward = (1-a)*(1-b)+2*a*b
            states = np.r_[np.zeros(B, dtype=int), next_s]
            acts = np.r_[a, b]
            old = np.where(acts, p[states], 1-p[states])
            d0, d1 = value[next_s]-value[0], reward-value[next_s]
            if method == "REINFORCE":
                adv = np.r_[reward, reward]
            elif method == "actor-critic":
                adv = np.r_[d0, d1]
            else:
                adv = np.r_[d0 + args.trace*d1, d1]
            # Keep the old denominators and advantages fixed across PPO epochs.
            for _ in range(6 if method == "PPO" else 1):
                prob = sigmoid(theta[states])
                ratio = np.where(acts, prob, 1-prob)/old
                active = ((adv >= 0) & (ratio <= 1+args.clip)) | ((adv < 0) & (ratio >= 1-args.clip))
                grad = (acts-prob)*adv*ratio*active
                theta += .45*np.bincount(states, weights=grad, minlength=3)/B
            if method != "REINFORCE":
                value += .4*np.bincount(states, weights=adv, minlength=3)/B


def softmax(x):
    w = np.exp(x-x.max(axis=-1, keepdims=True))
    return w/w.sum(axis=-1, keepdims=True)


def preference(seed, args):
    """Lab 6. A small conditional autoregressive model with two generated tokens.
    The first token is 'answer' or 'result'. The second is a digit in 0,...,3.
    Each prompt asks for an addition modulo four. No downloads or API calls.
    """
    prompts = [(i, j) for i in range(4) for j in range(4)]
    truth = np.array([(i+j)%4 for i, j in prompts])
    rows = np.arange(len(prompts))
    # A fixed dataset with every incorrect answer and both first-token styles.
    # Each winner/loser pair has the same style, so its first log terms cancel.
    for method in ("DPO", "GRPO"):
        rng = np.random.default_rng(seed)
        first = np.zeros((16, 2))
        digit = np.zeros((16, 2, 4))
        for epoch in range(61):
            p, q = softmax(first), softmax(digit)
            acc = (p*q[rows, :, truth]).sum(1).mean()
            yield method, epoch, "exact in-prompt accuracy", acc
            if epoch == 60:
                break
            if method == "DPO":
                # Uniform frozen reference. Sum gradients of log-sigmoid margins.
                for offset in (1, 2, 3):
                    wrong = (truth+offset)%4
                    margin = args.beta*(np.log(q[rows, :, truth])-np.log(q[rows, :, wrong]))
                    delta = .4*args.beta*sigmoid(-margin)/3
                    digit[rows, :, truth] += delta
                    digit[rows, :, wrong] -= delta
            else:
                # One fresh group per prompt. Two clipped epochs, no KL penalty.
                n = args.group
                x = np.repeat(rows, n)
                style = (rng.random(len(x)) < p[x, 1]).astype(int)
                z = (rng.random((len(x), 1)) > np.cumsum(q[x, style], 1)[:, :3]).sum(1)
                reward = (z == truth[x]).reshape(16, n).astype(float)
                advantage = ((reward-reward.mean(1, keepdims=True)) /
                             (reward.std(1, keepdims=True)+1e-8)).ravel()
                yield method, epoch, "constant group fraction", np.mean(reward.std(1)==0)
                for _ in range(2):
                    for logits, idx, action, old in [(first, (x,), style, p[x, style]),
                                                      (digit, (x, style), z, q[x, style, z])]:
                        probs = softmax(logits[idx])
                        ratio = probs[np.arange(len(x)), action]/old
                        active = np.where(advantage>0, ratio<=1+args.clip, ratio>=1-args.clip)
                        score = np.eye(probs.shape[1])[action]-probs
                        weight = active*ratio*advantage/(2*n)
                        np.add.at(logits, idx, .6*weight[:, None]*score)
        assert np.allclose(softmax(digit).sum(-1), 1)


def main():
    labs = [grid, walk, cliff, dqn, policy, preference]
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("lab", type=int, choices=range(1, 7), nargs="?", help="omit for all six")
    ap.add_argument("--seed", type=int, default=7)
    ap.add_argument("--runs", type=int, default=1, help="number of consecutive seeds")
    ap.add_argument("--trace", type=float, default=.7, help="lambda for labs 2 and 5")
    ap.add_argument("--alpha", type=float, default=.08, help="lab 2 step size")
    ap.add_argument("--epsilon", type=float, default=.1, help="lab 3 exploration")
    ap.add_argument("--steps", type=int, default=12000, help="lab 4 environment steps")
    ap.add_argument("--copy", type=int, default=100, help="lab 4 target copy interval")
    ap.add_argument("--recent", action="store_true", help="use latest 64 transitions in lab 4")
    ap.add_argument("--clip", type=float, default=.2, help="lab 5 and 6 clip width")
    ap.add_argument("--beta", type=float, default=1., help="lab 6 DPO scale")
    ap.add_argument("--group", type=int, default=8, help="lab 6 GRPO group size")
    args = ap.parse_args()
    if min(args.runs, args.steps, args.copy, args.group) < 1 or args.seed < 0:
        ap.error("counts must be positive and seed nonnegative")
    if not (0 <= args.trace <= 1 and 0 <= args.epsilon <= 1 and 0 < args.alpha <= 1
            and 0 < args.clip < 1 and 0 < args.beta <= 20):
        ap.error("check trace, epsilon, step, clip and beta ranges (0 < beta <= 20)")
    out = csv.writer(sys.stdout, lineterminator="\n")
    out.writerow(["lab", "seed", "method", "step", "metric", "value"])
    for n, experiment in enumerate(labs, 1):
        if args.lab and n != args.lab:
            continue
        for seed in range(args.seed, args.seed+args.runs):
            for method, step, metric, val in experiment(seed, args):
                if not np.isfinite(val):
                    raise ArithmeticError(f"non-finite {metric} in lab {n} at step {step}")
                out.writerow([n, seed, method, step, metric, f"{val:.9g}"])


if __name__ == "__main__":
    main()
