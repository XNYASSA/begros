import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { UserPlus, Trash2, ShieldCheck, Shield } from 'lucide-react';

export default function AdminsIndex({ admins, flash }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admins.store'), {
            onSuccess: () => reset(),
        });
    };

    const handleDelete = (admin) => {
        if (confirm(`Supprimer le compte de ${admin.name} ?`)) {
            router.delete(route('admins.destroy', admin.id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Gestion des administrateurs
                </h2>
            }
        >
            <Head title="Gestion des administrateurs" />

            <div className="py-10">
                <div className="mx-auto max-w-5xl sm:px-6 lg:px-8 space-y-8">

                    {flash?.success && (
                        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                            {flash.success}
                        </div>
                    )}

                    {/* Add new admin */}
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <h3 className="font-semibold text-begros-darkblue mb-4 flex items-center gap-2">
                            <UserPlus size={20} /> Ajouter un administrateur
                        </h3>
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <input
                                    type="text"
                                    placeholder="Nom complet"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange"
                                />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                            </div>
                            <div>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange"
                                />
                                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                            </div>
                            <div>
                                <input
                                    type="password"
                                    placeholder="Mot de passe (8+ caractères)"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange"
                                />
                                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                            </div>
                            <div className="md:col-span-3">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-begros-orange hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition duration-300 disabled:opacity-50"
                                >
                                    Créer le compte
                                </button>
                            </div>
                        </form>
                        <p className="text-xs text-gray-400 mt-3">
                            Les nouveaux comptes créés ici ont un accès <strong>admin standard</strong> (lecture du tableau de bord uniquement), sans contrôle supérieur sur la plateforme.
                        </p>
                    </div>

                    {/* Admin list */}
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <h3 className="font-semibold text-begros-darkblue mb-4">Comptes existants</h3>
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="text-left text-gray-500 border-b">
                                    <th className="pb-2 pr-4 font-medium">Nom</th>
                                    <th className="pb-2 pr-4 font-medium">Email</th>
                                    <th className="pb-2 pr-4 font-medium">Rôle</th>
                                    <th className="pb-2 pr-4 font-medium">Créé le</th>
                                    <th className="pb-2 font-medium">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {admins.map((admin) => (
                                    <tr key={admin.id} className="border-b last:border-0">
                                        <td className="py-3 pr-4">{admin.name}</td>
                                        <td className="py-3 pr-4 text-gray-600">{admin.email}</td>
                                        <td className="py-3 pr-4">
                                            {admin.role === 'super_admin' ? (
                                                <span className="inline-flex items-center gap-1 text-xs bg-begros-darkblue text-white px-2 py-1 rounded-full">
                                                    <ShieldCheck size={12} /> Super admin
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                                                    <Shield size={12} /> Admin
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-3 pr-4 text-gray-500">
                                            {new Date(admin.created_at).toLocaleDateString('fr-FR')}
                                        </td>
                                        <td className="py-3">
                                            {admin.role !== 'super_admin' && (
                                                <button
                                                    onClick={() => handleDelete(admin)}
                                                    className="text-red-500 hover:text-red-700"
                                                    title="Supprimer"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
