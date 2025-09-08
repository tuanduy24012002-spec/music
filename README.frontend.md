# Frontend folder structure

Suggested structure for this React Native app:

- src/
  - components/ # reusable UI components
  - screens/ # screen-level components (pages)
  - navigation/ # react-navigation stacks/tabs
  - hooks/ # custom hooks
  - services/ # API clients, data fetching
  - store/ # redux/mobx/rtk store
  - utils/ # helpers
  - constants/ # app constants
  - types/ # TypeScript types
  - styles/ # global style utilities
- assets/ # images, fonts, icons

How to use

- Point your app root to `src/navigation` from `App.tsx`.
- Install commonly used packages: `@react-navigation/native`, `@react-navigation/native-stack`, `react-native-screens`, `react-native-safe-area-context`.
