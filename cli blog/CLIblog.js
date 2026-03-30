//Build a simple blog CLI application

const posts = ["Animal husbandry","Childbirth","Liverpool football Club","Spatarcus","Web 3"]  //my blog posts


//function to add a new post
function addPost(newPost){
    posts.push(newPost);
    console.log("New post added:", newPost)
}


addPost("Family ties") //called the function to add the new post



//function deletePost
function deletePost(index){
    if (index >= 0 && index < posts.length){
        const removedPost = posts.splice(index,1);
        console.log(removedPost[0],"has been deleted")
    }
    else {
        console.log("Invalid index entered.")
    }
}
deletePost(3)


//function listPost
function listPost(){
    if (posts.length === 0){
        console.log("No post can be found");
        return
    }
    console.log("Here are a list of all our posts:")
    for (const post of posts){
        console.log(post)
    }
}

listPost()

