const agentTypes = [
	{ value: 'all', label: 'সকল এজেন্ট' },
	{ value: 'মাস্টার এজেন্ট', label: 'মাস্টার এজেন্ট' },
];

export default function SearchComponent({ onSearch }) {
	return (
		<div className="search-box">
			<h2>এজেন্ট এর আইডি নম্বর দিয়ে খুঁজুনঃ</h2>
			<div className="container">
				<form
					id="search-form"
					onSubmit={onSearch}
				>
					<label htmlFor="agentType">Agent Type:</label>
					<select id="agentType" name="agentType">
						{agentTypes.map((type) => (
							<option
								key={type.value}
								value={type.value}
							>
								{type.label}
							</option>
						))}
					</select>
					<label htmlFor="agentID">Agent ID:</label>
					<input
						id="agentID"
						name="agentID"
						required
					/>
					<button type="submit">Submit</button>
				</form>
			</div>
		</div>
	);
}
