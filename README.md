# Week 02: Weather & Study Planner

## How to run
ES modules and fetch need a local server:

    cd week-02
    python -m http.server 8000

Open http://localhost:8000

## Dependencies
A modern browser and Python 3 (for the server). Node 18+ only for `node --test`.

## Simulated weather
The weather is **not live**. It comes from fixed JSON files in `data/`. A 500 ms delay makes the loading state visible. No API key is used.

## Tests
| Test | Expected | Observed |
|---|---|---|
| Load Guntur / Vijayawada | Loading, then weather | As expected |
| Malformed JSON fixture | Error and Retry | "The file is not valid JSON" with Retry |
| Missing file | Error and Retry | HTTP 404 with Retry |
| Blank task | Rejected | "Enter a task name.", nothing added |
| Repeated task name | Two separate tasks | Two rows |
| Task text `<b>x</b>` | Shown as plain text | Shown literally |
| Filters | Matching tasks only | 1 completed, 2 open |
| Delete, then reload | Stays deleted | 2 of 3 remain |
| Invalid stored JSON | No crash | Empty list, no page errors |

## Why tasks can share a name but not an ID
A name is what the user types, and two study sessions can both be "Revise DSA". The ID identifies one particular record. Toggle and delete match on ID, so a shared ID would change or delete both tasks.

## Key observations
1. `fetch` does not reject on a 404, so `res.ok` must be checked.
2. A request counter stops a slow, older city response from replacing a newer one.
3. `textContent` keeps user input from running as HTML.
