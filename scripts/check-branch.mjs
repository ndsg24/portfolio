import conventional from '@commitlint/config-conventional'

const branch = process.argv[2]
const types = conventional.rules['type-enum'][2]
// Git has no current branch during a detached checkout or rebase.
if (branch && branch !== 'main') {
  const [type, description, ...extra] = branch.split('/')
  if (!types.includes(type) || extra.length || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(description ?? '')) {
    console.error('Use a branch name like feat/social-preview or fix/modal-controls.')
    console.error('Allowed types: ' + types.join(', '))
    process.exitCode = 1
  }
}
