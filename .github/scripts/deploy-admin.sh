#!/usr/bin/env bash
set -euo pipefail

archive=dist-admin.tar.gz
sha256=$(sha256sum "$archive" | cut -d ' ' -f 1)
aws s3 cp --only-show-errors "$archive" "s3://$RELEASE_BUCKET/admin/$DEPLOY_TARGET/$GITHUB_SHA/$sha256.tar.gz"

command_id=$(aws ssm send-command \
  --document-name "BCSD-KOIN-Admin-${DEPLOY_TARGET^}-Deploy" \
  --instance-ids "$INSTANCE_ID" \
  --parameters "revision=$GITHUB_SHA,sha256=$sha256" \
  --query 'Command.CommandId' --output text)
printf 'Admin %s SSM command: `%s`\n' "$DEPLOY_TARGET" "$command_id" >> "$GITHUB_STEP_SUMMARY"

deadline=$((SECONDS + 1320))
while (( SECONDS < deadline )); do
  if status=$(aws ssm get-command-invocation --command-id "$command_id" \
    --instance-id "$INSTANCE_ID" --query Status --output text 2>&1); then
    case "$status" in
      Success) exit 0 ;;
      Pending|InProgress|Delayed|Cancelling) ;;
      *) printf 'SSM command %s ended with status %s\n' "$command_id" "$status" >&2; exit 1 ;;
    esac
  elif [[ "$status" != *'(InvocationDoesNotExist)'* ]]; then
    printf '%s\n' "$status" >&2
    exit 1
  fi
  sleep 5
done
printf 'Timed out waiting for SSM command %s\n' "$command_id" >&2
exit 1
