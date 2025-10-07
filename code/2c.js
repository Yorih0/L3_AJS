//2ai
async function fetch_posts()
{
    try
    {
        let response = await fetch('https://jsonplaceholder.typicode.com/posts')
        let json = await response.json();
        let map = json.map(item=>item.title)
        map = map.sort((item1,item2)=>item2.length -  item1.length)
        console.log(map)
    }
    catch(error)
    {
        console.log("Блин-блинский" + error)
    }
}
fetch_posts()
//2aii
async function fetch_commets()
{
    try
    {
        let response = await fetch('https://jsonplaceholder.typicode.com/comments')
        let json = await response.json();
        let map = json.map(item=>item.name)
        map = map.sort()
        console.log(map)
    }
    catch(error)
    {
        console.log("Блин-блинский" + error)
    }
}
fetch_commets()
//2bi
async function fetch_users()
{
    try
    {
        let response = await fetch('https://jsonplaceholder.typicode.com/users')
        let json = await response.json();
        let map = json.map(item=>
        ({
            id: item.id,
            name: item.name,
            username: item.username,
            email: item.email,
            phone: item.phone
        }))
    console.log(map)
    }
    catch(error)
    {
        console.log("Блин-блинский" + error)
    }
}
fetch_users()
//2bii
async function fetch_todos()
{
    try
    {
        let response = await fetch('https://jsonplaceholder.typicode.com/todos')
    let json = await response.json();
    let map = json.filter(item=>item.completed == false)
    console.log(map)
    }
    catch(error)
    {
        console.log("Блин-блинский" + error)
    }
}
fetch_todos()