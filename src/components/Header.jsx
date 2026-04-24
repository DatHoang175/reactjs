export default function Header() {
  return (
    <>
      <div>
        <div className="row">
          <header>
            <div className="row frame-header">
              <div className="row">
                <div className="col-md-4 cch text-center">HOTLINE: 0985608947</div>
                <div className="col-md-4 cch text-center">LIÊN HỆ</div>
                <div className="col-md-4 cch text-center">
                  <button className="btn btn-info" type="button">
                    <i className="bi bi-cart ">Giỏ Hàng</i>
                  </button>
                  <button className="btn btn-primary" id="btn-login">
                    Đăng nhập
                  </button>
                </div>
              </div>
            </div>
          </header>
        </div>
        <div className="container">
          <div className="row">
            <nav className="navbar navbar-expand-sm navbar-dark bg-success">
              <div className="container-fluid">
                <a className="navbar-brand" href="javascript:void(0)">
                  <img
                    alt=""
                    src="./img/banner_1.png"
                    style={{
                      width: "40px",
                    }}
                  />
                </a>
                <button
                  className="navbar-toggler"
                  data-bs-target="#mynavbar"
                  data-bs-toggle="collapse"
                  type="button">
                  <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="mynavbar">
                  <ul className="navbar-nav me-auto">
                    <li className="nav-item">
                      <a className="nav-link" href="javascript:void(0)">
                        Trang Chủ
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="./gioithieu.html">
                        Giới thiệu
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="javascript:void(0)">
                        Sản phẩm
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="./tintuc.html">
                        Tin tức
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="javascript:void(0)">
                        Liên hệ
                      </a>
                    </li>
                  </ul>
                  <form className="d-flex">
                    <input
                      className="form-control me-2"
                      placeholder="Search"
                      type="text"
                    />
                    <button className="btn btn-primary" type="button">
                      Search
                    </button>
                  </form>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
