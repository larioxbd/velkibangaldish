import { useSystem } from '@/lib/system';

const bgcolors = ['#EFEFEF', '#FFF6F3'];
const headRow = (
	<tr>
		<td>
			<span>ID NO</span>
		</td>
		<td>
			<span>AGENT</span>
		</td>
		<td>
			<span>APP</span>
		</td>
		<td>
			<span>PHONE NUMBER</span>
		</td>
		<td>
			<span>COMPLAIN</span>
		</td>
	</tr>
);

export default function AgentsTabel({ agent_id, parent_agent_id, total, list }) {
	const { n, settings } = useSystem();

	return (
		<div id="tables">
			<div className="table-container">
				<h4>
					সাব এডমিন {parent_agent_id} এর অধীনে সুপার এজেন্ট {agent_id} এর অধীনে সর্বমোট মাস্টার এজেন্ট আছে{' '}
					{total} জন
				</h4>
				<table>
					<tbody>
						{headRow}
						{list.map(({ agent_id, agent_type, phone }, index) => (
							<tr
								key={index}
								bgcolor={bgcolors[index % 2]}
							>
								<td style={{ textAlign: 'center' }}>
									<strong>
										<span style={{ fontSize: '15px' }}>{agent_id}</span>
									</strong>
								</td>
								<td style={{ textAlign: 'center' }}>
									<span style={{ fontSize: '15px' }}>
										<strong>{agent_type}</strong>
									</span>
								</td>
								<td style={{ textAlign: 'center' }}>
									<a
										href={`https://wa.me/${phone}`}
										target="_blank"
									>
										{settings.app_icon_url ? (
											<img
												style={{ display: 'block', marginLeft: 'auto', marginRight: 'auto' }}
												src={settings.app_icon_url}
												alt="Whats App"
												width="25"
												height="25"
											/>
										) : (
											<span>Whats App</span>
										)}
									</a>
								</td>
								<td style={{ textAlign: 'center' }}>
									<strong>
										<a
											href={`https://wa.me/${phone}`}
											target="_blank"
										>
											<span style={{ fontSize: '15px' }}>{phone}</span>
										</a>
									</strong>
								</td>
								<td style={{ textAlign: 'center' }}>
									<a
										href={`https://wa.me/${settings.customer_service}`}
										target="_blank"
									>
										<span style={{ fontSize: '15px' }}>
											<strong>অভিযোগ</strong>
										</span>
									</a>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
