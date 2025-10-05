<script lang="ts">
    import SveltubePng from "../assets/sveltube.png";
	import type { LayoutProps } from './$types';
    let { data, children }: LayoutProps = $props();
    console.log("data:", data.items[0].snippet.tags[0]);
    const {etag, items} = data;

</script>

<aside>
    <a href="/"><img src={SveltubePng} alt="sveltube"></a>
    <nav>
        
        <ul>
            <li><a href="/">Discover</a></li>
            <li><a href="/">Trending</a></li>
            <li><a href="/">Following</a></li>
        </ul>
        <ul>
            <h2>YOUR VIDEOS</h2>
            <li><a href="/">Favorite</a></li>
            <li><a href="/">My Videos</a></li>
            <li><a href="/">Play History</a></li>
        </ul>
        <ul>
            <h2>MY PLAYLIST</h2>
            <li><a href="/">English Songs</a></li>
            <li><a href="/">Hind Songs</a></li>
            <li><a href="/">Pop Music</a></li>
        </ul>
        <ul>
            <h2>CHANNELS</h2>
            <li><a href={`https://youtube.com/${data.items[0].snippet.channelId}`}>{data.items[0].snippet.channelTitle}</a></li>
            <li><a href={`https://youtube.com/${data.items[2].snippet.channelId}`}>{data.items[2].snippet.channelTitle}</a></li>
            <li><a href={`https://youtube.com/${data.items[10].snippet.channelId}`}>{data.items[10].snippet.channelTitle}</a></li>
            <li><a href={`https://youtube.com/${data.items[13].snippet.channelId}`}>{data.items[13].snippet.channelTitle}</a></li>
        </ul>
        <ul>
            <h2>POPULAR HASHTAGS</h2>
            <li><a href="/">#{data.items[3].snippet.tags[0]}</a></li>
            <li><a href="/">#{data.items[9].snippet.tags[0]}</a></li>
            <li><a href="/">#{data.items[12].snippet.tags[0]}</a></li>
            <li><a href="/">#{data.items[16].snippet.tags[0]}</a></li>
            <li><a href="/">#{data.items[22].snippet.tags[0]}</a></li>
            <li><a href="/">#{data.items[39].snippet.tags[0]}</a></li>
            <li><a href="/">#{data.items[49].snippet.tags[0]}</a></li>
            <li><a href="/">#{data.items[9].snippet.tags[0]}</a></li>
        </ul>
        
        
    </nav>
</aside>

{@render children()}

<style>
    aside {
        float: left;
        padding-top: 1.5rem;
        width: 10%;
    }
    img {
        width: 160px;
    }
    nav {
        display:flex;
        flex-direction: column;
        margin-top: 2rem;
        
    }
    ul {
        list-style: none;
        display:flex;
        flex-direction: column;
        gap: 1rem;
        color: #f0eff1;
        padding-left: 15px;
    }

    h2 {
        padding-left: 15px;
        font-size: 20px;
    }

    ul:last-child {
        display: grid;
        grid-template-columns: repeat(2, auto);
        font-size: 10px;
        gap:0.5rem;
        justify-items:space-between;
    }

    ul:last-child li {
        width: 100%;
        border-radius: 20px;
        background: rgb(66, 49, 94);
        align-self: start;
    }

    ul:last-child h2 {
        font-size: 24px;
        grid-column-start: 1;
        grid-column-end: 3;
    }

    li {
        padding: 5px 15px;
    }

    li a {
       color: #f0eff1;
    }

    li:hover {
       border-radius: 20px;
       background: rgb(238, 94, 94);
    }
</style>