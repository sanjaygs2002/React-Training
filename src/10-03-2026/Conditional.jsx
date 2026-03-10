
export default function Conditional(){
    const isLogin = true;
    return(
        <>
            {isLogin ? <h1>Welcome</h1> : <h2>Hi Welcome</h2>}       
        </>
    )

}