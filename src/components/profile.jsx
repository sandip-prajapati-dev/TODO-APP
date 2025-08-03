const Profile = ({ user }) =>{
    const {name,email, phone, birth} = user;
    return(
        <>
            <h1>My Profile </h1>
            <h3><p>Name: {name}</p>
                <p>Email: {email}</p>
                <p>Phone: {phone}</p>
                <p>Birth: {birth}</p>
            </h3>
        </>
    );
};

const userData = {
  name: "Sandip Prajapati",
  email: "sandip.prajapati@example.com",
  phone: "+91-9876543210",
  birth: "1999-08-15"
};

export { userData };
export default Profile;