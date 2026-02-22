import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { IoMdCart } from "react-icons/io";
import "./Header.css";
import Slide from '../Slide/Slide';

function Header({ countcart }) {

    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        if (search.trim() !== "") {
            navigate(`/products?search=${search}`);
        }
    };
    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top">
                <div className="container-fluid">
                    <Link className='navbar-brand fw-bold' to="/">Products Shop</Link>

                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className='nav-link' to="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className='nav-link' to="/products">Products</Link>
                            </li>
                            <li className="nav-item">
                                <Link className='nav-link' to="/about">About</Link>
                            </li>
                            <li className="nav-item">
                                <Link className='nav-link' to="/contact">Contact</Link>
                            </li>
                        </ul>

                        {/* SEARCH */}
                        <form className="d-flex" onSubmit={handleSearch}>
                            <input
                                className="form-control me-2"
                                type="search"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <button className="btn btn-outline-success me-3" type="submit">
                                Search
                            </button>
                        </form>

                        <Link className='btn btn-outline-primary fs-5 position-relative' to={"/cart"}>
                            <IoMdCart />
                            {countcart > 0 && (
                                <span className='position-absolute top-0 start-100 translate-middle badge bg-danger rounded-circle'>
                                    {countcart}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </nav>
            <Slide />
        </div>
    )
}

export default Header;