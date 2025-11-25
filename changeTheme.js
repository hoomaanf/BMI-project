export default function changeTheme (color){
  const root = document.documentElement;


  root.style.setProperty("--main-color", color);
}