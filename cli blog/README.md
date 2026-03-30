# Command Line Blog Application

A simple Command Line Interface (CLI) blog application built with JavaScript. This project allows you to **add**, **delete**, and **list blog posts** directly from the terminal.

---

## Features

- Add a new blog post  
- Delete an existing post by index  
- View all available blog posts  

---

## Project Structure

The application uses a simple array to store blog posts and provides functions to manage them.

---

## How It Works

### 1. Initial Blog Posts  
The app starts with a predefined list of blog posts such as:
- Animal husbandry  
- Childbirth  
- Liverpool Football Club  
- Spatarcus  
- Web 3  

---

### 2. Add a Post  
You can add a new blog post using the `addPost` function.

**Example:**
```javascript
addPost("Family ties");
```

---

### 3. Delete a Post  
You can delete a post by passing its index to the `deletePost` function.

**Example:**
```javascript
deletePost(3);
```

If the index is invalid, an error message will be displayed.

---

### 4. List All Posts  
The `listPost` function displays all available blog posts in the console.

**Example:**
```javascript
listPost();
```

If no posts exist, it shows a message indicating that no posts were found.

---

## Logic Overview

- Posts are stored in an array  
- Functions are used to manipulate the array:
  - Add → pushes a new item  
  - Delete → removes item using index  
  - List → loops through and displays all posts  

---

## How to Run

1. Ensure you have Node.js installed  
2. Open your terminal  
3. Navigate to the project folder  
4. Run the file using:


## Future Improvements

- Accept user input from the terminal  
- Save posts to a file or database  
- Add post editing functionality  
- Improve CLI interaction with prompts  

---

