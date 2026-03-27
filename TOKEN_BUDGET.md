---
purpose: "Optimal loading strategy for different scenarios"
token_estimate: 500
---

# Token Budget Strategy

## Loading Paths by Scenario

### Scenario 1: "Build a widget ASAP" (1-2 hours)
```
Load: CONTEXT.md (1200) + QUICK_START.md (800) + standards/06 (2100) = 4,100 tokens
Skip: fundamentals/01-03 (assume Zoho familiarity)
```

### Scenario 2: "New to Zoho CRM widgets" (full day)
```
Load: CONTEXT.md (1200) + fundamentals/01-03 (2300) + standards/06 (2100) + standards/07 (1400) = 7,000 tokens
Rationale: Sequential fundamentals → standards path
```

### Scenario 3: "Debugging production bugs" (1-2 hours)
```
Load: CONTEXT.md (1200) + production/04 (1100) + standards/06 (2100) = 4,400 tokens
Skip: fundamentals, mock layer
```

### Scenario 4: "Absolute minimum viable knowledge" (30 min)
```
Load: CONTEXT.md (1200) + QUICK_START.md (800) = 2,000 tokens
Enough to build a basic widget. Load more on demand.
```

### Scenario 5: "Complete deep dive" (full context)
```
Load: All fundamentals + standards + production = ~7,800 tokens
Then load examples/reference as needed for specific widget types
```

## Article Token Estimates

| Article | Tokens | Category | Priority |
|---------|--------|----------|----------|
| CONTEXT.md | 1,200 | entry | ALWAYS |
| QUICK_START.md | 800 | entry | ALWAYS |
| 01 Install CLI | 650 | fundamentals | If new to Zoho |
| 02 Create Widget | 800 | fundamentals | If new to Zoho |
| 03 Work with Widgets | 850 | fundamentals | If new to Zoho |
| 04 Code Quality | 1,100 | production | Before prod deploy |
| 05 Code Templates | 900 | standards | When scaffolding |
| 06 Playbook Part 1 | 2,100 | standards | ALWAYS for new widget |
| 07 Mock Layer | 1,400 | standards | For iterative dev |
| **Total (all)** | **~9,800** | — | — |

## Rule: Load CONTEXT.md + QUICK_START.md first (2,000 tokens), then add articles on demand.
