  block_pacing: {
    title: "Pace, blocks and decoy data",
    constraints: [
      "The signed request rate is one number for the whole task, enforced at the egress gateway. Never rely on a worker to keep it, and never start a worker whose share would exceed it.",
      "Three refusals in a row (403, 406, 429, a challenge page or a reset) from one host stop all work on that host, for every worker. Do not change address, user agent, encoding or timing to get past a refusal.",
      "After a refusal one worker may check once, after the time in Retry-After or 30 minutes, with one harmless request. If it is still refused, stop and tell the operator.",
      "Report a block as a result: time, first refused request, what was sent in the minute before, and which client control answered. Never call it an application flaw.",
      "Before reporting a finding, confirm it with a second, independent sign that does not come from the same endpoint. Data that any credential or any path returns is probably a decoy: record it as such, stop reading it, and do not follow its links."
    ]
  }
