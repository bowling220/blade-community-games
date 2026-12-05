# Security policy

The repository currently contains community planning and documentation; there is no supported game release or production service. Security reports about this repository and its configuration are welcome.

## Report privately

Use **Security → Report a vulnerability** on this repository to open a private vulnerability report. If that control is unavailable, use GitHub’s private reporting/support mechanisms or an available private contact route explicitly published by [@bowling220](https://github.com/bowling220). Never put exploit details, credentials, or personal information in a public issue or Discussion. Do not guess a contact address.

Include affected files or settings, impact, safe reproduction steps, and a suggested mitigation if known. Share only the minimum information needed. Do not access others’ data, disrupt services, or test systems without authorization. There is no bug bounty or guaranteed response deadline.

The maintainer will assess impact, coordinate a private fix, validate it, and agree on any public disclosure with the reporter when possible. If a secret is exposed, its owner should revoke or rotate it immediately, inspect usage, then coordinate removal from current content and history. Deleting a file alone does not invalidate a credential.

## Contribution safeguards

- Never commit `.env` secrets, access tokens, private keys, private datasets, or unredacted logs.
- Use placeholders in examples. Review the entire staged diff before publishing.
- Fork PRs must not receive secrets. Do not execute untrusted PR code in privileged workflows or use `pull_request_target` to run contributed code.
- AI tools must not receive private information or credentials.
- Future hosting and permissions require an agreed design and minimum necessary access. No service purchases are authorized by this project setup.
