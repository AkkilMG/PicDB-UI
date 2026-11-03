


export default function PrivacyPolicyTable({title, headings, tables}: any) {
    return (
        <section className="mb-12">
            <h2 className="text-2xl font-semibold text-ink mb-4">{title}</h2>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 rounded-md shadow-sm">
                    <thead className="bg-line/50"><tr>
                        {headings.map((heading: any, index: number) => (
                            <th scope="col" key={index} className="px-6 py-3 text-left text-sm font-medium text-ink-soft tracking-wider">
                                {heading}
                            </th>
                        ))}
                    </tr></thead>
                    <tbody className="cursor-pointer bg-surface divide-y divide-gray-200">
                        {tables.map((table: any, index: number) => (
                            <tr key={index}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-ink">{table.title}</td>
                                <td className="px-6 py-4 text-sm text-ink-soft">{table.body}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}