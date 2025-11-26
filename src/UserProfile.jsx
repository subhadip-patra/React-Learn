import style from "./css/userProfile.module.css";
function UserProfile() {
  return (
    <div>
      <div className={style.card}>
        <img
          className={style.img}
          src="https://www.w3schools.com/howto/img_avatar.png"
        />
        <div className={style.text}>
          <h4>Subhadip Patra</h4>
          <p> Software Developer</p>
        </div>
      </div>
    </div>
  );
}
export default UserProfile;
