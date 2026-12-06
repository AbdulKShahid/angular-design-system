# Project constitution

1. **Design for package consumers.** Keep public component and theme APIs small, documented, and explicit. Document breaking changes and how consumers should adapt.
2. **Make accessibility part of the component contract.** Prefer native semantics where they fit. Verify labels, visible focus, and keyboard behaviour for interactive components.
3. **Own the design and reuse proven behaviour.** Build original visual styles and Angular APIs. Use focused dependencies such as Angular CDK for behaviour they already handle.
4. **Keep examples aligned with the release.** Compile runnable examples against the public API. Give developers and agents access to the same component guidance for the version they use.
5. **Verify the shipped package.** Before publishing, install the production tarball in a fresh app on the supported Angular baseline and follow the consumer setup instructions.
6. **Keep runtime boundaries clear.** Ship the components and theme for application use. Keep the showcase, Storybook, and the read-only MCP server as development and reference tools.
