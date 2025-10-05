<script>
    import LikeSvg from "@/assets/like.svg"
    import RedLikeSvg from "@/assets/redlike.svg"
    import ThumbupSvg from "@/assets/thumbs-up.svg"
    import ThumbupactiveSvg from "@/assets/thumbs-up-active.svg"

    let {count, favorite} = $props();
</script>


<div class="like-button-block">
    <button onclick={() => count++}>
        {#if !count}
        <img src={ThumbupSvg} alt="like" />
        {:else}
        <img src={ThumbupactiveSvg} alt="active like"/>
        {/if}
    </button>
    <h4>{count}</h4>
    <button onclick={() => {favorite = !favorite}}>
        {#if !favorite}
        <img src={LikeSvg} alt="favorite" />
        {:else}
        <img src={RedLikeSvg} alt="active favorite"/>
        {/if}
    </button>    
</div>

<style>
   .list {
    background: transparent;
    display: grid;
    grid-template-columns: repeat(4, auto);
    gap: 2rem;
    list-style: none;
    padding: 0;
    width: 95%;
    margin: auto;
    color: #f0eff1;
  }
  .list-item:first-child {
    grid-column-start: 1;
    grid-column-end: 5;
    height: fit-content;
    position: relative;
  }

  /* .list-item-search {
    grid-column-start: inherit;
    grid-column-end: inherit;
    height: fit-content;
  }
    .list-item, .list-item-search {
        display: flex;
        flex-direction: column;
    } */

    .like-button-block {
        display: flex;
        gap: 0.5rem;
        color: #d0ced1;
        align-items:center;
        position: absolute;
        bottom: 5rem;
        right: 4rem;
        width: 20%;
        justify-content: space-between;
    }

    .like-button-block button {
        padding: 0;
        cursor: pointer;
    }

    .like-button-block button:last-child {
        flex-grow: 1;
    }

    .like-button-block h4 {
        margin: 0;
        margin-right: 1rem;
    }
    
    .list-item:first-child+.like-button-block {
        position: absolute;
        top: 4rem;
        right: 15rem;
        color: #f0eff1;
    }
</style>