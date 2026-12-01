import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { Mail, Hotel, FileSignature, TrendingUp } from 'lucide-react';

function StatCard({ icon: Icon, label, total, recent, color }) {
    return (
        <div className="bg-white rounded-lg shadow-sm p-6 flex items-center gap-4">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center ${color}`}>
                <Icon size={26} className="text-white" />
            </div>
            <div>
                <p className="text-3xl font-bold text-begros-darkblue">{total}</p>
                <p className="text-sm text-gray-500">{label}</p>
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                    <TrendingUp size={12} /> {recent} ces 7 derniers jours
                </p>
            </div>
        </div>
    );
}

function DataTable({ title, rows, columns }) {
    return (
        <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-semibold text-begros-darkblue mb-4">{title}</h3>
            {rows.length === 0 ? (
                <p className="text-sm text-gray-400">Aucune demande pour le moment.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-gray-500 border-b">
                                {columns.map((col) => (
                                    <th key={col.key} className="pb-2 pr-4 font-medium">{col.label}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.id} className="border-b last:border-0">
                                    {columns.map((col) => (
                                        <td key={col.key} className="py-2 pr-4 text-gray-700 align-top">
                                            {col.render ? col.render(row) : row[col.key]}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default function Dashboard({ stats, recentContacts, recentHotelBookings, recentQuotations }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Tableau de bord
                </h2>
            }
        >
            <Head title="Tableau de bord" />

            <div className="py-10">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 space-y-8">

                    {/* Stat cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard
                            icon={Mail}
                            label="Messages de contact"
                            total={stats.contacts.total}
                            recent={stats.contacts.recent}
                            color="bg-begros-orange"
                        />
                        <StatCard
                            icon={Hotel}
                            label="Réservations d'hôtel"
                            total={stats.hotelBookings.total}
                            recent={stats.hotelBookings.recent}
                            color="bg-begros-blue"
                        />
                        <StatCard
                            icon={FileSignature}
                            label="Demandes de devis"
                            total={stats.quotations.total}
                            recent={stats.quotations.recent}
                            color="bg-begros-darkblue"
                        />
                    </div>

                    {/* Recent contacts */}
                    <DataTable
                        title="Derniers messages de contact"
                        rows={recentContacts}
                        columns={[
                            { key: 'name', label: 'Nom' },
                            { key: 'email', label: 'Email' },
                            { key: 'subject', label: 'Sujet' },
                            { key: 'created_at', label: 'Date', render: (r) => new Date(r.created_at).toLocaleString('fr-FR') },
                        ]}
                    />

                    {/* Recent hotel bookings */}
                    <DataTable
                        title="Dernières demandes de réservation d'hôtel"
                        rows={recentHotelBookings}
                        columns={[
                            { key: 'name', label: 'Nom' },
                            { key: 'destination', label: 'Destination' },
                            { key: 'checkin', label: 'Arrivée' },
                            { key: 'checkout', label: 'Départ' },
                            { key: 'guests', label: 'Personnes' },
                            { key: 'created_at', label: 'Date', render: (r) => new Date(r.created_at).toLocaleString('fr-FR') },
                        ]}
                    />

                    {/* Recent quotations */}
                    <DataTable
                        title="Dernières demandes de devis"
                        rows={recentQuotations}
                        columns={[
                            { key: 'name', label: 'Nom' },
                            { key: 'company', label: 'Société' },
                            { key: 'service_type', label: 'Service' },
                            { key: 'budget', label: 'Budget', render: (r) => r.budget ? `${r.budget} ${r.currency}` : '-' },
                            { key: 'created_at', label: 'Date', render: (r) => new Date(r.created_at).toLocaleString('fr-FR') },
                        ]}
                    />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
