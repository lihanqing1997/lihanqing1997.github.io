"""Small, reproducible experiments for the Transformer notes. Python 3.8+."""
import argparse
import math
import random
import statistics


def sigmoid(x):
    if x >= 0:
        return 1 / (1 + math.exp(-x))
    mass = math.exp(x)
    return mass / (1 + mass)


def log_sum_exp(scores):
    peak = max(scores)
    return peak + math.log(sum(math.exp(x - peak) for x in scores))


def next_token_law(prefix):
    """A toy predictor with an explicit dependence on earlier documents."""
    last = prefix[-1]
    if last == "B":
        previous = [x for x in prefix[:-1] if x in ("A", "C")]
        chance_c = 0.5 if not previous else (0.9 if previous[-1] == "A" else 0.1)
        return {"A": 1 - chance_c, "C": chance_c}
    if last == "E":
        return {"B": 0.25, "E": 0.75}
    return {"E": 0.8, last: 0.2}


def pack(args):
    documents = [("B", "A", "E"), ("B", "C", "E")]
    packed = [(i, token) for i, words in enumerate(documents) for token in words]
    losses = []
    print("row  visible prefix  target  probability")
    for t, (doc, _) in enumerate(packed[:-1]):
        target_doc, target = packed[t + 1]
        if doc != target_doc and not args.score_boundary:
            continue
        visible = [x for i, x in packed[:t + 1] if args.allow_cross_context or i == doc]
        prob = next_token_law(visible)[target]
        losses.append(-math.log(prob))
        print(f"{t + 1:>3}  {''.join(visible):<14}  {target:>4}  {prob:.3f}")
    loss = statistics.mean(losses)
    print(f"scored targets={len(losses)}, mean nats={loss:.6f}, perplexity={math.exp(loss):.6f}")


def pointer(gap, distractors, match_index=0):
    """One matching key, distinct value labels, and an identity readout of attention."""
    scores = [0.0] * (distractors + 1)
    scores[match_index] = gap
    log_z = log_sum_exp(scores)
    return [math.exp(score - log_z) for score in scores], log_z - gap


def train_attention(args):
    gap = 0.0
    h = 1e-5
    _, plus = pointer(gap + h, args.distractors)
    _, minus = pointer(gap - h, args.distractors)
    probs, initial_loss = pointer(gap, args.distractors)
    print(f"initial nats={initial_loss:.6f}, analytic gradient={probs[0]-1:.6f}, "
          f"finite difference={(plus-minus)/(2*h):.6f}")
    for _ in range(args.steps):
        probs, _ = pointer(gap, args.distractors)
        gap -= args.rate * (probs[0] - 1)
    print(f"after {args.steps} updates, score gap={gap:.6f}")
    for n in (args.distractors, args.test_distractors):
        first, loss = pointer(gap, n)
        last, _ = pointer(gap, n, match_index=n)
        print(f"distractors={n}, correct mass={first[0]:.6f}, "
              f"match moved to end={last[-1]:.6f}, mean nats={loss:.6f}")


def allocation(args):
    # N and D are measured in reference units, with unit coefficients in the loss.
    k = args.budget
    a, b = args.alpha, args.beta
    log_n = (math.log(a / b) + b * math.log(k)) / (a + b)
    optimum = math.exp(log_n)
    print("size ratio   N         D         N*D       predicted nats")
    for factor in (0.25, 0.5, 1, 2, 4):
        n = optimum * factor
        d = k / n
        loss = 1.2 + n ** (-a) + d ** (-b)
        print(f"{factor:>10.2f}  {n:>8.3f}  {d:>8.3f}  {n*d:>8.3f}  {loss:.6f}")


def preference(args):
    reference_logit = math.log(args.reference / (1 - args.reference))
    u = reference_logit
    for _ in range(args.steps):
        judge = sigmoid(args.beta * (u - reference_logit))
        u -= args.rate * args.beta * (judge - args.preferred)
    if 0 < args.preferred < 1:
        optimum = reference_logit + math.log(args.preferred / (1 - args.preferred)) / args.beta
        print(f"exact policy probability={sigmoid(optimum):.6f}")
    else:
        print("unanimous comparisons: the pair likelihood has no finite minimizing logit")
    print(f"fitted policy probability={sigmoid(u):.6f}, "
          f"predicted rater preference={sigmoid(args.beta*(u-reference_logit)):.6f}")


def row_attention(query, keys, values):
    scores = [query * key for key in keys]
    peak = max(scores)
    mass = [math.exp(s - peak) for s in scores]
    return sum(w * v for w, v in zip(mass, values)) / sum(mass)


def tiled_attention(query, keys, values, tile):
    peak, mass, value_sum = -math.inf, 0.0, 0.0
    for start in range(0, len(keys), tile):
        scores = [query * key for key in keys[start:start + tile]]
        next_peak = max(peak, max(scores))
        scale = math.exp(peak - next_peak)
        mass *= scale
        value_sum *= scale
        for j, score in enumerate(scores, start):
            weight = math.exp(score - next_peak)
            mass += weight
            value_sum += weight * values[j]
        peak = next_peak
    return value_sum / mass


def cache(args):
    pattern = [1, -1, -1, 1, 1]
    tokens = [pattern[i % len(pattern)] for i in range(args.length)]
    keys, values = [], []
    full_pairs = cache_pairs = 0
    largest_error = 0.0
    print("prefix    full last row    cached row    tiled cached row")
    for t, token in enumerate(tokens, 1):
        prefix = tokens[:t]
        fresh_keys = list(prefix)
        fresh_values = [2 + x for x in prefix]
        # Recompute every causal row as a full forward pass would.
        full = [row_attention(args.scale * x, fresh_keys[:j], fresh_values[:j])
                for j, x in enumerate(prefix, 1)]
        full_pairs += t * (t + 1) // 2
        keys.append(token)
        values.append(2 + token)
        query = args.scale * token
        cached = row_attention(query, keys, values)
        tiled = tiled_attention(query, keys, values, args.tile)
        cache_pairs += t
        largest_error = max(largest_error, abs(full[-1] - cached), abs(full[-1] - tiled))
        if t <= 4 or t == len(tokens):
            print(f"{t:>6}    {full[-1]:>13.6f}   {cached:>11.6f}   {tiled:>16.6f}")
    print(f"score pairs: full reruns={full_pairs}, incremental={cache_pairs}, "
          f"largest absolute difference={largest_error:.3g}")


def evaluate(args):
    rng = random.Random(args.seed)
    rates = [(0.15, 0.25), (0.75, 0.85)]  # Half hard and half easy in the population.
    observations = []
    for _ in range(args.tasks):
        pair = rng.choice(rates)
        results = []
        for p in pair:
            draws = [rng.random() < p for _ in range(args.draws)]
            results.append((int(draws[0]), int(any(draws)), int(2 * sum(draws) > len(draws))))
        observations.append(results)
    print("rule              A          B          B-A        paired SE")
    for col, label in enumerate(("first draw", "any correct", "majority")):
        left = [row[0][col] for row in observations]
        right = [row[1][col] for row in observations]
        diffs = [b - a for a, b in zip(left, right)]
        stderr = statistics.stdev(diffs) / math.sqrt(len(diffs))
        print(f"{label:<13}  {statistics.mean(left):>8.4f}   {statistics.mean(right):>8.4f}"
              f"   {statistics.mean(diffs):>8.4f}   {stderr:>10.4f}")
    oracle = [statistics.mean(1 - (1 - pair[i]) ** args.draws for pair in rates)
              for i in range(2)]
    print(f"population oracle coverage: A={oracle[0]:.6f}, B={oracle[1]:.6f}")


def bounded_int(low, high, odd=False):
    def parse(raw):
        value = int(raw)
        if not low <= value <= high or (odd and value % 2 == 0):
            qualifier = "odd " if odd else ""
            raise argparse.ArgumentTypeError(f"use an {qualifier}integer from {low} to {high}")
        return value
    return parse


def bounded_real(low, high):
    def parse(raw):
        value = float(raw)
        if not low <= value <= high or not math.isfinite(value):
            raise argparse.ArgumentTypeError(f"use a finite number from {low} to {high}")
        return value
    return parse


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    labs = parser.add_subparsers(dest="lab", required=True)
    p = labs.add_parser("pack", help="separate the loss and attention masks")
    p.add_argument("--allow-cross-context", action="store_true")
    p.add_argument("--score-boundary", action="store_true")
    p.set_defaults(run=pack)
    p = labs.add_parser("attention", help="fit a one-head pointer and lengthen its context")
    p.add_argument("--distractors", type=bounded_int(1, 1000), default=1)
    p.add_argument("--test-distractors", type=bounded_int(1, 1000), default=9)
    p.add_argument("--steps", type=bounded_int(0, 2000), default=20)
    p.add_argument("--rate", type=bounded_real(0, 10), default=0.5)
    p.set_defaults(run=train_attention)
    p = labs.add_parser("allocation", help="compare model and data sizes at fixed compute")
    p.add_argument("--budget", type=bounded_real(0.01, 1e8), default=64)
    p.add_argument("--alpha", type=bounded_real(0.05, 2), default=1/3)
    p.add_argument("--beta", type=bounded_real(0.05, 2), default=1/3)
    p.set_defaults(run=allocation)
    p = labs.add_parser("preference", help="fit a two-response DPO policy")
    p.add_argument("--reference", type=bounded_real(0.0001, 0.9999), default=0.5)
    p.add_argument("--preferred", type=bounded_real(0, 1), default=0.7)
    p.add_argument("--beta", type=bounded_real(0.05, 10), default=2)
    p.add_argument("--steps", type=bounded_int(0, 10000), default=100)
    p.add_argument("--rate", type=bounded_real(0, 10), default=0.2)
    p.set_defaults(run=preference)
    p = labs.add_parser("cache", help="compare full, cached and tiled attention")
    p.add_argument("--length", type=bounded_int(1, 128), default=4)
    p.add_argument("--tile", type=bounded_int(1, 128), default=2)
    p.add_argument("--scale", type=bounded_real(-1000, 1000), default=1)
    p.set_defaults(run=cache)
    p = labs.add_parser("evaluate", help="compare answer rules on paired sampled tasks")
    p.add_argument("--tasks", type=bounded_int(2, 5000), default=200)
    p.add_argument("--draws", type=bounded_int(1, 101, odd=True), default=3)
    p.add_argument("--seed", type=int, default=7)
    p.set_defaults(run=evaluate)
    args = parser.parse_args()
    args.run(args)


if __name__ == "__main__":
    main()
