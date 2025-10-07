try
{
  //i
fetch('https://jsonplaceholder.typicode.com/posts')
  .then(response => response.json())
  .then(json => json.map(item =>item.title))
  .then(map => console.log(map.sort((item1 , item2) => item2.length - item1.length)))
//ii
fetch('https://jsonplaceholder.typicode.com/comments')
  .then(response => response.json())
  .then(json => json.map(item =>item.name))
  .then(map => console.log(map.sort()))
}
catch(error)
{
  console.log("Блин-блинский" + error)
}