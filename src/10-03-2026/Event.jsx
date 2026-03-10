// Handling events in functional components

export default function Event(){
    function Button(){
        alert("Button is clicked by me")
    }

    return(
        <>
        <button onClick={Button}>Click me</button>
        </>
    )
}