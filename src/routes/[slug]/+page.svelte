<script lang="ts">
    import type { PageProps } from '../$types';

    let { data }: PageProps = $props();
    const {items} = data;
    const videoId = location.href.slice(location.href.lastIndexOf("/")+1);
    const findVideo = () => items.find(item => item.id === videoId);
    const {id, channelThumbnail, snippet: { thumbnails, title, channelTitle} } = findVideo();
    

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
