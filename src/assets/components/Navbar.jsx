import appleLogo from "../images/Apple_logo_white.svg";

const NavbarApple = () => {
  return (
    <div className="d-flex justify-content-between align-items-center bg-dark py-2 px-4 ">
      <i class="bi bi-list text-danger fs-3"></i>
      <div className="d-flex align-items-center">
        <img
          className=""
          src={appleLogo}
          alt="Logo"
          style={{ height: "25px" }}
        />
        <h2 className="p-0 m-0 text-white">Music</h2>
      </div>
      <h3 className="text-danger p-0 m-0">Accedi</h3>
    </div>
  );
};

export default NavbarApple;
