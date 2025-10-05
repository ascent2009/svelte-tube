<script lang="ts">
    import ChannelSvg from "@/assets/youtube.svg"
    import BackPng from "@/assets/backtomain.png"
    import LikeSvg from "@/assets/like.svg"
    import RedLikeSvg from "@/assets/redlike.svg"
    import type { PageProps } from '../$types';
    import LikesComponent from '$lib/components/LikesComponent.svelte';

    let toggleDescription = $state(false)

    let { data }: PageProps = $props();
    
    const {items} = data;
    
    const videoId = location.pathname.slice(1)
    
    const findVideo = () => items.find(item => item.id === videoId);
    const {id, snippet: { title, channelTitle, channelId, description, publishedAt} } = findVideo();
    console.log(videoId)
    
    const collapseText = () => {
        toggleDescription = !toggleDescription;
        console.log('toggleDescription: ', toggleDescription);
    }

    
</script>

<main class="item-container">
    <!-- <a class="back-link" href="/" title="Back to Home Page"><img src={BackPng} alt="to Main page"></a> -->
    <iframe class="item-video" src={`https://www.youtube.com/embed/${id}`} title="YouTube video player" frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    <div class="item-text">
        <h1 class="item-title">{title}</h1>
        <h4 class="item-description">{toggleDescription ? description : `${description.slice(0, 500)}...`}
            {#if description.length > 500}
                <button class="item-description-more-button" onclick={() => collapseText()}>{!toggleDescription ? "unfold " : "fold"}</button>
            {/if}
        </h4>    
        <h4 class="item-publishedAt">{publishedAt.slice(0,-1).replace("T", " ")}</h4>
        <a class="item-channel-link" title="channel" href={`https://youtube.com/${channelId}`}><img src={ChannelSvg} alt="youtube channel"/><h2>{channelTitle}</h2></a>
        <!-- <LikesComponent {count} {handleLikes} />  -->
    </div>
</main>

<style>
    .item-container {
        display: flex;
        flex-direction: column;
        margin: auto;
        width: 80%;
        height: fit-content;
        gap: 3rem;
        color: #f0eff1;
        margin-bottom: 2rem;
        position: relative;
    }

    .back-link {
        position: absolute;
        top: 5%;
        left: -10%;
        width: 70px;
    }

    .back-link img {
        max-width: 100%;
    }
    .item-video {
        margin-top: 3rem;
        width: 100%;
        height: 50rem;
    }
    .item-channel-link {
        display: flex;
        gap: 1rem;
        align-items:center;
        opacity: 0.7;
        width: fit-content;
        transition: 0.7s;
    }
    
    .item-channel-link:hover {
        opacity: 1;
    }
    .item-description {
        font-weight: normal;
        line-height: 1.7;
        font-size: 18px;
    }
    .item-description-more-button {
        background-color: transparent;
        border: none;
        outline: none;
        color: rgb(110, 10, 240);
        font-size: inherit;
        display: inline-block;
    }
    .item-description-more-button-hidden {
        background-color: transparent;
        border: none;
        outline: none;
        color: rgb(110, 10, 240);
        font-size: inherit;
        display: none;
    }

    .item-description-more-button:hover {
        transform: scale(1.1);
        font-weight: 600;
        transition: 0.3s;
        color: rgb(118, 118, 240);
    }
</style>