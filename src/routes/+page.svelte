<script lang="ts">
    import Button, { Label } from '@smui/button';
    import AwardPng from "../assets/awardbowl.png"
    import SveltubePng from "../assets/sveltube.png"
    
    import type { PageProps } from './$types';
    let { data }: PageProps = $props();
    const {etag, items} = data;
    
    //

    let search = $state("")

    const inputChange = (val:string) => {
      search = val;
      console.log(search);
    }

    const searchData = () => {
      if (!search) {
        return items
      } 
      else {
        return items.filter(item => item.snippet.title.includes(search) || item.snippet.description.includes(search))
      }
    };
    // const {snippet: { title, description} } = searchData();
    console.log(searchData());
</script>




<main>
  <form class="form">
    <img src={SveltubePng} alt="sveltube">
    <input bind:value={search} class="input" type="text" placeholder="Search here" oninput={(e) => inputChange(e.target.value)}/> 
  </form>
  
  <ul class="list">
      {#each searchData() as {id, snippet: {title, thumbnails, description} }(id)}
        
          <li class={!search ? "list-item" : "list-item-search"}>
            <a href="/{id}">
              <img src={thumbnails.medium.url} alt={id}/>
              <div class="prime-video"><span>VIDEO OF THE DAY</span><img src={AwardPng} alt="award"></div>
              <div class="title-block"><h1>{title}</h1><h2>{description.slice(0, 300)}...</h2></div>
            </a>    
          </li>
          
      {/each}
  </ul>
 </main> 


<style>
  /* Accessing the class with "*" in front limits
    the scope to anything under this component's
    elements. */
  
  * :global(.myClass) {
    font-style: italic;
    background-color: blue;
    color: white;
    padding:20px;
  }

  a {
	appearance: none;
	text-decoration: none;
	color: inherit;
}
main {
  position: relative;
}

  .form {
    position: absolute;
    width: 65%;
    /* margin: auto; */
    top: 2em;
    left: 12%;
    z-index: 2;
    display: flex;
    gap: 2rem;
    
  }

  .form img {
    width: 160px;
    /* width: 48px; */
  } 
  .input {
    border: 3px solid #f0eff1;
    outline: none;
    border-radius: 2rem;
    background-color: transparent;
    padding: 1rem;
    width: 60%;
    color: #f0eff1;
    font-size: 22px;
  }

  .input::placeholder {
    color: #d0ced1;
  }

  input:focus {
    border: 3px solid #63546e
  }
  .list {
    background: transparent;
    display: grid;
    grid-template-columns: repeat(5, 19%);
    gap: 2rem;
    list-style: none;
    padding: 0;
    width: 95%;
    margin: auto;
    padding-top: 9rem;    
    color: #f0eff1;
  }
  .list-item:first-child {
    grid-column-start: 1;
    grid-column-end: 6;
    height: fit-content;
  }

  .list-item-search {
    grid-column-start: inherit;
    grid-column-end: inherit;
    height: fit-content;
  }

.list-item:first-child a {
  position: relative;
  display: flex;
  justify-content: center;
}  

 .list-item:first-child a .prime-video {
    display: flex;
    align-items: center;
    gap: 20px;
    font-weight: bold;
    position: absolute;
    top: 10%;
    left: 15%;
    z-index: 1;
    font-size: 28px;
 }

 .list-item:first-child a .prime-video img {
    width: 32px;
 }

 .list-item:first-child a .title-block {
    display: flex;
    flex-direction: column;
    position: absolute;
    width: 40%;
    top: 25%;
    left: 15%;
    gap: 2rem;
    z-index: 1;
 }

 .list-item:first-child a .title-block h1 {
    font-size: 48px;
    opacity: 1;
    
 }

 .list-item a {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items:center;
 }

 .list-item a img {
  border-radius: 1rem;
 }

 .list-item-search a img {
  border-radius: 1rem;
 }
 .list-item:first-child a .title-block h2 {
    display: block;
    font-size: 24px;
    margin: 0;
    font-weight: 400;
 }

.list-item a .prime-video {
  display: none;
 }

 .list-item-search a .prime-video {
  display: none;
 }

 .list-item a .title-block h2{
    display: none;
 }

.list-item-search a .title-block h2{
    display: none;
 }
 
 .list-item-search a .title-block h1 {
    font-size: 16px;
    margin: 0;
    opacity: 0.5;
    font-weight: 400;
 }

 .list-item:first-child a img {
  width: 80%;
  opacity: 0.7;
  filter: blur(10)
}
          
</style>