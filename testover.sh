#!/usr/bin/env bash
# testover - daily Linux fundamentals tests
set -u
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

usage() {
  echo "Usage:"
  echo "  ./testover.sh list          show available tests"
  echo "  ./testover.sh start <day>   set up the practice folder and show tasks"
  echo "  ./testover.sh tasks <day>   show the tasks again"
  echo "  ./testover.sh check <day>   grade your tasks and take the quiz"
  echo "  ./testover.sh scores        show past results"
}

load_day() {
  [[ "${1:-}" =~ ^[0-9]{1,2}$ ]] || { usage; exit 1; }
  DAY=$((10#$1))
  NN=$(printf '%02d' "$DAY")
  FILE="$ROOT/tests/day$NN.sh"
  [[ -f "$FILE" ]] || { echo "No test for day $DAY yet. Try: ./testover.sh list"; exit 1; }
  SANDBOX="$ROOT/sandbox/day$NN"
  source "$FILE"
}

# task "description" command...   -> passes if the command succeeds
task() {
  local desc="$1"; shift
  TOTAL=$((TOTAL + 1))
  if "$@" >/dev/null 2>&1; then
    SCORE=$((SCORE + 1)); echo "  PASS  $desc"
  else
    echo "  FAIL  $desc"
  fi
}

run_quiz() {
  local entry q a b c d ans reply
  echo
  echo "Quiz (type a, b, c or d)"
  for entry in "${QUIZ[@]}"; do
    IFS='|' read -r q a b c d ans <<< "$entry"
    printf '\n%s\n  a) %s\n  b) %s\n  c) %s\n  d) %s\n' "$q" "$a" "$b" "$c" "$d"
    read -r -p "> " reply || reply=""
    TOTAL=$((TOTAL + 1))
    if [[ "${reply,,}" == "$ans" ]]; then
      SCORE=$((SCORE + 1)); echo "Correct"
    else
      echo "Wrong - answer is $ans"
    fi
  done
}

case "${1:-}" in
  list)
    for f in "$ROOT"/tests/day*.sh; do
      ( source "$f"; n=${f##*day}; echo "Day $((10#${n%.sh})) - $TITLE" )
    done
    ;;
  start)
    load_day "${2:-}"
    if [[ -d "$SANDBOX" ]]; then
      read -r -p "Day $DAY is already started. Reset it? [y/N] " r
      [[ "${r,,}" == y ]] || exit 0
      rm -rf -- "$SANDBOX"
    fi
    mkdir -p "$SANDBOX"
    ( cd "$SANDBOX" && setup )
    echo "Day $DAY - $TITLE"
    echo
    show_tasks
    echo
    echo "Work inside:  cd $SANDBOX"
    echo "When done:    $ROOT/testover.sh check $DAY"
    ;;
  tasks)
    load_day "${2:-}"
    show_tasks
    ;;
  check)
    load_day "${2:-}"
    [[ -d "$SANDBOX" ]] || { echo "Run ./testover.sh start $DAY first."; exit 1; }
    SCORE=0; TOTAL=0
    echo "Day $DAY - $TITLE"
    echo
    cd "$SANDBOX" || exit 1
    check
    run_quiz
    echo
    echo "Score: $SCORE/$TOTAL"
    echo "$(date '+%Y-%m-%d %H:%M')  day $DAY  $SCORE/$TOTAL" >> "$ROOT/results.log"
    ;;
  scores)
    cat "$ROOT/results.log" 2>/dev/null || echo "No results yet."
    ;;
  *)
    usage
    ;;
esac
