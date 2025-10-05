<script lang="ts">
    import Button, { Label } from '@smui/button';
    import AwardPng from "../assets/awardbowl.png"
    import SveltubePng from "../assets/sveltube.png"
    import SearchSvg from "../assets/search.svg"
    import LikeSvg from "../assets/like.svg"
    import RedLikeSvg from "../assets/redlike.svg"
    import UserSvg from "../assets/user.svg"
    import NouserSvg from "../assets/nouser.svg"
    import LikesComponent from '$lib/components/LikesComponent.svelte';

    
    import type { PageProps } from './$types';
    let { data }: PageProps = $props();
    const {etag, items} = data;
    
    
    //

    let search = $state("");
    let count = $state(0);
    let user = $state(false);
    let favorite = $state(false);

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
    console.log("search:", searchData());
    
    // const handleLikes = () => {
    //   // const buttons = document.querySelectorAll("button");  
    //   // buttons.forEach(button => button.addEventListener("click", () => {
    //     count++;
    //   // }))
    // }

    const auth = () => {
      user = !user
    } 
    
</script>




<main>
  <section class="header">
    <form class="form">
      {#if !search}
        <img src={SearchSvg} alt="search" />
      {/if}
      <input value={search} class="input" type="text" placeholder="Search here" oninput={(e) => inputChange(e.target.value)}/>
    </form>
    <button class="auth" onclick={() => {
          user = !user;
          console.log(user);
        }
      }>
      <img src={user ? UserSvg : NouserSvg} alt="auth"/>
    </button>
  </section>
  
  <ul class="list">
      {#each searchData() as {id, snippet: {title, thumbnails, description} }(id)}
        
          <li class={!search ? "list-item" : "list-item-search"}>
            <a href="/{id}">
              <div class="image-block"><img src={thumbnails.medium.url} alt={id}/></div>
              <div class="prime-video"><span>VIDEO OF THE DAY</span><img src={AwardPng} alt="award"></div>
              <div class="title-block"><h1>{title}</h1>
                <h2 title={description.length < 300 ? null : description}
                    style={description.length < 300 ? "text-overflow: auto;" : "text-overflow: ellipsis;white-space: nowrap;"}
                >
                {description}
              </h2>
            </div>
            </a>
            <!-- <div class="like-button-block">
              <button onclick={handleLikes}>
                {#if !count}
                <img src={LikeSvg} alt="like" />
                {:else}
                <img src={RedLikeSvg} alt="active like"/>
                {/if}
              </button>
              <h4>{count} likes</h4>    
            </div> -->
           <LikesComponent {count} {favorite} /> 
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
    width: 80%;
    margin: auto;
    padding-left: 5rem;
  }

  .header {
    width: 95%;
    margin: auto;
    padding: 2rem 0 3rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    
  }

  .form {
    /* position: absolute; */
    width: 75%;
    
    /* top: 2em;
    left: 12%;
    z-index: 2; */
    display: flex;
    /* gap: 2rem; */
    border: 3px solid #f0eff1;
    border-radius: 2rem;
  }

  .form img {
    width: 40px;
    padding-left: 1rem;
  } 
  .input {
    border: none;
    outline: none;
    /* border-radius: 2rem; */
    background-color: transparent;
    padding: 1rem;
    width: 60%;
    color: #f0eff1;
    font-size: 22px;
  }

  .input::placeholder {
    color: #d0ced1;
  }

  form:focus {
    border-color: #63546e
  }

  .auth {
    width: 48px;
    height: 48px;
    outline: 3px solid #f0eff1;
    border-radius: 50%;
    padding: 0;
    margin: 0;
    display: flex;
    justify-content: center;
    align-items:center;
  }
  .list {
    background: transparent;
    display: grid;
    grid-template-columns: repeat(4, auto);
    gap: 2rem;
    list-style: none;
    padding: 0;
    width: 95%;
    margin: auto;
    /* padding-top: 9rem;     */
    color: #f0eff1;
  }
  .list-item:first-child {
    grid-column-start: 1;
    grid-column-end: 5;
    height: fit-content;
    position: relative;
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
    overflow: hidden;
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
    font-weight: bold;
    height: fit-content;
 }

.list-item, .list-item-search {
  display: flex;
  flex-direction: column;
  position: relative;
} 
 .list-item a, .list-item-search a {
  display: flex;
  flex-direction: column;
  align-items:center;
  gap: 1rem;
 }
.list-item a .image-block {
  width: 100%;
}
 
 .list-item a .image-block img, .list-item-search a .image-block img {
  border-radius: 1rem;
  height: 11rem;
 }

 .list-item a .image-block img:hover, .list-item-search a .image-block img:hover {
  outline: 1px solid white;
 }

 .list-item:first-child a .title-block h2 {
    display: block;
    font-size: 22px;
    margin: 0;
    font-weight: 400;
    /* max-height: 5rem; */
    /* filter: blur(5px); */
    /* white-space: nowrap; */
    overflow: hidden;
    /* text-overflow: ellipsis; */
 }

 .list-item a .prime-video, .list-item-search a .prime-video {
  display: none;
 }

.list-item a .title-block, .list-item-search a .title-block {
  width: 100%;
  
}

 .list-item a .title-block h1, .list-item-search a .title-block h1  {
    font-size: 16px;
    margin: 0;
    opacity: 0.5;
    font-weight: 400;
    height: 3.5rem;
    
 }

 .list-item a .title-block h2, .list-item-search a .title-block h2{
    display: none;
 }

 /* .list-item .like-button-block, .list-item-search .like-button-block {
    display: flex;
    gap: 1rem;
    color: #d0ced1;
    align-items:center;
 } */

 /* .list-item .like-button-block button, .list-item-search .like-button-block button{
    padding: 0;
    cursor: pointer;
 } */

 /* .list-item .like-button-block h4, .list-item-search .like-button-block h4 {
    margin: 0;
 } */
 
 .list-item:first-child .like-button-block {
    position: absolute;
    top: 4rem;
    right: 15rem;
    color: #f0eff1;
 }

  /* .list-item:first-child a .image-block {
    width: 100%;
  } */
  .list-item:first-child a .image-block img {
    width: 100%;
    opacity: 0.7;
    filter: blur(10);
    height: auto;
  }
  
</style>