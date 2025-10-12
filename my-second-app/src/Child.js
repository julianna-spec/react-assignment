
    import PHOTO from './Assets/profile.jpg';
    import './Child.css';
function Child() {
        const name = "Wunmi";
        let department = "Software Engineering";
        let matricNo = "24/0501";
        const age = 10
    

    return (
        <div>
            <h1>This is the Child Component</h1>
            <p>My name is {name}</p>
            <p>I am {age} years old</p>
            <p>I am in the department of {department}</p>
            <p>My matric number is {matricNo}</p>
            {age >=18? <p>You are an Adult </p> : <p>You are a Minor</p>}
           
            <img src={PHOTO} />
        </div>
    )

}
export default Child;