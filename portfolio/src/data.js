const javascript = [
  [1, 'Functions & closures', 'Variables, scope and a closure-based counter.', ['Scope', 'Closures']],
  [2, 'Array fundamentals', 'Practice looping through and transforming arrays.', ['Loops', 'Arrays']],
  [7, 'Array methods', 'Explore mapping, filtering and reducing collections.', ['Map', 'Filter', 'Reduce']],
  [8, 'Async JavaScript', 'Practice promises, async functions and error handling.', ['Promises', 'Async']],
]
const react = [
  [2, 'Student components', 'Compose a student profile from reusable components.', ['Components', 'JSX']],
  [3, 'Reusable cards', 'Build reusable cards with titles and children.', ['Props', 'Children']],
  [4, 'Navigation links', 'Move between home, student and about pages.', ['Routing', 'Links']],
  [5, 'Product routing', 'Navigate through a product list with React Router.', ['Routes', 'Navigation']],
  [6, 'State & visibility', 'Update a counter and toggle content with state.', ['useState', 'Events']],
  [7, 'Fruit management', 'Add, update and remove items from a list.', ['Arrays', 'State']],
  [8, 'Editable list', 'Add and edit text entries with a controlled input.', ['Forms', 'State']],
  [9, 'Student form', 'Manage student details in a controlled form.', ['Forms', 'CRUD']],
  [10, 'CRUD operations', 'Create, edit and delete user records in memory.', ['CRUD', 'Forms']],
  [11, 'Registration & login', 'Explore a local registration and dashboard flow.', ['Routing', 'Local storage']],
  [12, 'Effect hooks', 'Explore effects, dependency arrays, timers and cleanup.', ['useEffect', 'Timers', 'Cleanup']],
]
export const tasks = [
  ...javascript.map(([day, title, description, tags]) => ({ day, title, description, tags, type: 'javascript' })),
  ...react.map(([day, title, description, tags]) => ({ day, title, description, tags, type: 'react' })),
]
export const label = type => type === 'javascript' ? 'JavaScript' : 'React'
export const taskUrl = task => '/task/' + task.type + '/' + task.day
