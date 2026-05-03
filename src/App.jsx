import React from 'react'
import './App.css'
import ProductList from './components/ProductList'

export default function App() {
	return (
		<div className="app-root">
			<header className="app-header">
				<h1>Product Listing</h1>
				<p className="subtitle">A simple product listing using the public Products API</p>
			</header>

			<main>
				<ProductList />
			</main>

			<footer className="app-footer">Built with React • Free public API sample</footer>
		</div>
	)
}
