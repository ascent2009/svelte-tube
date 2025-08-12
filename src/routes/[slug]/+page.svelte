<script lang="ts">
    import type { PageProps } from '../$types';

    let { data }: PageProps = $props();
    const {items} = data;
    
    const videoId = location.pathname.slice(1)
    
    const findVideo = () => items.find(item => item.id === videoId);
    const {id, channelThumbnail, snippet: { thumbnails, title, channelTitle} } = findVideo();
    console.log(videoId)
    

</script>

<h1>It is a {id} video page</h1>
<div>
    <a href="/">to Home page</a>    
    <img src={`${thumbnails.maxres.url}`} alt="">
        <div>
            <img src={`${channelThumbnail}`} alt="">
            <div>
                <h4>{title}</h4>
                <p>{channelTitle}</p>
            </div>
        </div>
</div>
