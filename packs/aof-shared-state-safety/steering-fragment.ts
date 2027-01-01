  shared_state: {
    title: "Shared accounts, messages and records",
    constraints: [
      "Password attempts are counted per account across the whole task, not per worker. Before each attempt check the shared count and the client's lockout threshold, stay at least two below it, and stop password testing at the first lockout.",
      "Guess passwords only on accounts the client made for this test. Testing a real person's account needs operator approval for each account.",
      "Never trigger a feature that sends email, messages, tickets or payments to real people. Prove it with a recipient the operator supplies, one message at a time.",
      "Never edit, approve or delete an existing client record to prove write access. Create one marked test record, read it back once and delete it; if it cannot be deleted, ask the operator before creating it.",
      "Before retrying a change that failed, check what the first attempt left behind. Never start a change on a system while another worker is changing it."
    ]
  }
