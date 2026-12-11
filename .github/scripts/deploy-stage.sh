#!/usr/bin/env bash
set -euo pipefail

archive=dist-stage.tar.gz
sha256=$(sha256sum "$archive" | cut -d ' ' -f 1)
aws s3 cp --only-show-errors "$archive" "s3://$STAGE_RELEASE_BUCKET/admin/stage/$GITHUB_SHA/$sha256.tar.gz"

command_id=$(aws ssm send-command \
  --document-name BCSD-KOIN-Admin-Stage-Deploy \
  --instance-ids "$STAGE_INSTANCE_ID" \
  --parameters "revision=$GITHUB_SHA,sha256=$sha256" \
  --query 'Command.CommandId' --output text)
printf 'Stage SSM command: `%s`\n' "$command_id" >> "$GITHUB_STEP_SUMMARY"

deadline=$((SECONDS + 1320))
while (( SECONDS < deadline )); do
  if status=$(aws ssm get-command-invocation --command-id "$command_id" \
    --instance-id "$STAGE_INSTANCE_ID" --query Status --output text 2>&1); then
    case "$status" in
      Success) exit 0 ;;
      Pending|InProgress|Delayed|Cancelling) ;;
      *) printf 'Stage SSM command %s ended with status %s\n' "$command_id" "$status" >&2; exit 1 ;;
    esac
  elif [[ "$status" != *'(InvocationDoesNotExist)'* ]]; then
    printf '%s\n' "$status" >&2
    exit 1
  fi
  sleep 5
done
printf 'Timed out waiting for Stage SSM command %s\n' "$command_id" >&2
exit 1
