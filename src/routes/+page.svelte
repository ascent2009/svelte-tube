<script lang="ts">
    import Button, { Label } from '@smui/button';
    
    import type { PageProps } from './$types';
    let { data }: PageProps = $props();
    const {etag, items} = data;
    
    
    console.log(data);

</script>




<h1>Welcome to SvelteKit</h1>
<div>

    <p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<Button 
    variant="raised"
    color="primary">
<Label>This button has a Class</Label></Button></div>
<div class="mdc-typography--headline2">Headline 2</div>

<ul class="list">
    {#each items as {id, snippet: {title, thumbnails} }(id)}
        <li>
            <h2>{title}</h2>
            <a href="/{id}"><img src={thumbnails.high.url} alt={id}/></a>
        </li>
    {/each}

</ul>
  
<a href="/about">About</a>        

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
  .list {
    display: grid;
    grid-template-columns: auto auto auto auto;
    gap: 2rem;
  }
</style>