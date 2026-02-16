main branch:
- its all the features
- only "merge(feature branch): n versions of a feature"

features branch:
- its a feature
- sections of the landing page, part of the main component: "feat(global): n version of x section of the main component, the landing page"
- full secondary component: "feat(global): n version of a secondary component, the other page"

sub-features branch:
- its a feature of a feature
- a part of the full version of a section of the main component: "add(location): part of a n version of x section of the main component, the landing page"
- a part of a full secondary component. "add(location): part of a n version of a secondary component, the other page"

The main branch need the features branch. The features branch need the sub-feature branch.
Authorized commit message type in the main branch: merge(), chore()
Authorized commit messgae type in a feature branch: merge(), feat(), chore()
Authorized commit message type in a sub-feature branch: add(), style(), fix(), chore(), refactor(), perf(), revert(), test(), docs()

No merge will be done locally. Only pull request are allowed.