let blogPosts = []
let nextId = 1
let nextCommentId = 1

const initializeData = () => {
  const savedPosts = localStorage.getItem('blogPosts')
  
  if (savedPosts) {
    const parsed = JSON.parse(savedPosts)
    blogPosts = parsed.posts
    nextId = parsed.nextId || blogPosts.length + 1
    nextCommentId = parsed.nextCommentId || 1
  } else {
    blogPosts = [
      {
        id: 1,
        title: "Getting Started with React",
        excerpt: "Learn the basics of React development and how to build your first application with modern best practices.",
        content: `# Getting Started with React

React is a powerful JavaScript library for building user interfaces. In this comprehensive guide, we'll explore the fundamental concepts that every React developer should know.

## What is React?

React is a declarative, efficient, and flexible JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called "components."

## Key Concepts

### Components
Components are the building blocks of any React application. They are like JavaScript functions that return HTML elements.

### JSX
JSX is a syntax extension for JavaScript that looks similar to HTML. It makes writing React components more intuitive.

### Props
Props are arguments passed into React components. They are like function parameters in JavaScript.

### State
State is a built-in React object that contains data or information about the component.

## Getting Started

To start a new React project, you can use Create React App:

\\\`\\\`\\\`bash
npx create-react-app my-app
cd my-app
npm start
\\\`\\\`\\\`

This will set up a new React application with all the necessary tools and configurations.

## Conclusion

React has revolutionized front-end development with its component-based architecture and virtual DOM. Start building today and join the millions of developers who love React!`,
        author: "John Doe",
        date: "2024-01-15",
        readTime: "5 min read",
        category: "React",
        comments: [
          {
            id: 1,
            author: "Jane Smith",
            content: "Great introduction to React! Looking forward to more advanced topics.",
            date: "2024-01-16"
          },
          {
            id: 2,
            author: "Mike Johnson",
            content: "Very helpful for beginners. The examples are clear and easy to follow.",
            date: "2024-01-17"
          }
        ]
      },
      {
        id: 2,
        title: "Mastering JavaScript ES6+ Features",
        excerpt: "Explore the powerful new features in modern JavaScript that will make your code cleaner and more efficient.",
        content: `# Mastering JavaScript ES6+ Features

JavaScript has evolved significantly with the introduction of ES6 and subsequent versions. These new features have made JavaScript more powerful and expressive than ever before.

## Arrow Functions

Arrow functions provide a concise syntax for writing function expressions. They also lexically bind the \\\`this\\\` value.

\\\`\\\`\\\`javascript
// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;
\\\`\\\`\\\`

## Template Literals

Template literals provide an easy way to create multiline strings and perform string interpolation.

\\\`\\\`\\\`javascript
const name = "John";
const message = \\\`Hello, \\\${name}!
Welcome to our website.\\\`;
\\\`\\\`\\\`

## Conclusion

Mastering these ES6+ features will significantly improve your JavaScript code quality and productivity.`,
        author: "Jane Smith",
        date: "2024-01-12",
        readTime: "8 min read",
        category: "JavaScript",
        comments: [
          {
            id: 3,
            author: "Sarah Wilson",
            content: "Excellent overview of modern JavaScript features!",
            date: "2024-01-13"
          }
        ]
      }
    ]
    nextId = 3
    nextCommentId = 4
    saveToLocalStorage()
  }
}

const saveToLocalStorage = () => {
  const data = {
    posts: blogPosts,
    nextId,
    nextCommentId
  }
  localStorage.setItem('blogPosts', JSON.stringify(data))
}

initializeData()

export const getPosts = () => {
  return [...blogPosts].sort((a, b) => new Date(b.date) - new Date(a.date))
}

export const getPostById = (id) => {
  return blogPosts.find(post => post.id === parseInt(id))
}

export const addPost = (postData) => {
  const newPost = {
    id: nextId++,
    title: postData.title,
    excerpt: postData.excerpt,
    content: postData.content,
    author: postData.author,
    date: new Date().toISOString().split('T')[0],
    readTime: postData.readTime || "5 min read",
    category: postData.category,
    comments: []
  }
  
  blogPosts.unshift(newPost)
  saveToLocalStorage()
  return newPost
}

export const updatePost = (postId, updatedData) => {
  const postIndex = blogPosts.findIndex(post => post.id === parseInt(postId))
  if (postIndex !== -1) {
    blogPosts[postIndex] = {
      ...blogPosts[postIndex],
      ...updatedData,
      id: parseInt(postId),
      date: blogPosts[postIndex].date
    }
    saveToLocalStorage()
    return blogPosts[postIndex]
  }
  return null
}

export const deletePost = (postId) => {
  const postIndex = blogPosts.findIndex(post => post.id === parseInt(postId))
  if (postIndex !== -1) {
    const deletedPost = blogPosts.splice(postIndex, 1)[0]
    saveToLocalStorage()
    return deletedPost
  }
  return null
}

export const addComment = (postId, comment) => {
  const post = blogPosts.find(p => p.id === parseInt(postId))
  if (post) {
    const newComment = {
      ...comment,
      id: nextCommentId++,
      date: new Date().toISOString().split('T')[0]
    }
    post.comments.push(newComment)
    saveToLocalStorage()
    return newComment
  }
  return null
}

export const deleteComment = (postId, commentId) => {
  const post = blogPosts.find(p => p.id === parseInt(postId))
  if (post) {
    const commentIndex = post.comments.findIndex(comment => comment.id === parseInt(commentId))
    if (commentIndex !== -1) {
      const deletedComment = post.comments.splice(commentIndex, 1)[0]
      saveToLocalStorage()
      return deletedComment
    }
  }
  return null
}

export const getCategories = () => {
  const categories = new Set(blogPosts.map(post => post.category))
  return Array.from(categories)
}

export const getPostsByCategory = (category) => {
  return blogPosts.filter(post => post.category === category)
}

export const canUserEditPost = (post, user) => {
  console.log('=== PERMISSIONS CHECK ===')
  console.log('Post Author:', post.author)
  console.log('User:', user)
  
  // If no user is logged in, they can't edit
  if (!user) {
    console.log('❌ No user logged in')
    return false
  }
  
  console.log('User Name:', user.name)
  console.log('User Role:', user.role)
  
  // Admin can edit all posts
  if (user.role === 'admin') {
    console.log('✅ User is admin - can edit all posts')
    return true
  }
  
  // Regular users can only edit posts they authored
  const postAuthorNormalized = post.author.toLowerCase().trim()
  const userNameNormalized = user.name.toLowerCase().trim()
  const authorsMatch = postAuthorNormalized === userNameNormalized
  
  console.log('Post Author (normalized):', postAuthorNormalized)
  console.log('User Name (normalized):', userNameNormalized)
  console.log('Authors Match:', authorsMatch)
  
  if (authorsMatch) {
    console.log('✅ User can edit this post (author match)')
  } else {
    console.log('❌ User cannot edit this post (author mismatch)')
  }
  
  return authorsMatch
}