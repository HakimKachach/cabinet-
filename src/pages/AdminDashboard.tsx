import { useState, useEffect } from "react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import {
  Calendar,
  Clock,
  User,
  Phone,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  Activity,
  Users,
  ArrowLeft,
  Sparkles,
  LogOut,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    navigate("/login");
  };

  const generateTestData = () => {
    const testData = [
      {
        id: "test-1",
        name: "Mohammed Alami",
        phone: "06 12 34 56 78",
        service: "Consultation générale",
        date: "2025-01-15",
        status: "confirmed",
        createdAt: new Date().toISOString()
      },
      {
        id: "test-2",
        name: "Fatima Zahra",
        phone: "06 98 76 54 32",
        service: "Blanchiment dentaire",
        date: "2025-02-20",
        status: "pending",
        createdAt: new Date().toISOString()
      },
      {
        id: "test-3",
        name: "Youssef Benali",
        phone: "06 11 22 33 44",
        service: "Implantologie",
        date: "2025-03-10",
        status: "cancelled",
        createdAt: new Date().toISOString()
      },
      {
        id: "test-4",
        name: "Amina Tazi",
        phone: "06 55 66 77 88",
        service: "Orthodontie",
        date: "2025-04-05",
        status: "confirmed",
        createdAt: new Date().toISOString()
      },
      {
        id: "test-5",
        name: "Karim Idrissi",
        phone: "06 99 88 77 66",
        service: "Urgence dentaire",
        date: "2025-05-12",
        status: "pending",
        createdAt: new Date().toISOString()
      }
    ];
    
    const existingBookings = JSON.parse(localStorage.getItem("dental_bookings") || "[]");
    const updatedBookings = [...testData, ...existingBookings];
    
    localStorage.setItem("dental_bookings", JSON.stringify(updatedBookings));
    setBookings(updatedBookings);
    alert("Données de test 2025 générées avec succès !");
  };

  useEffect(() => {
    // Load bookings from localStorage
    const savedBookings = JSON.parse(
      localStorage.getItem("dental_bookings") || "[]",
    );
    setBookings(savedBookings);
  }, []);

  const updateStatus = (id: string, newStatus: string) => {
    const updatedBookings = bookings.map((b) =>
      b.id === id ? { ...b, status: newStatus } : b,
    );
    setBookings(updatedBookings);
    localStorage.setItem("dental_bookings", JSON.stringify(updatedBookings));
  };

  const deleteBooking = (id: string) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce rendez-vous ?")) {
      const updatedBookings = bookings.filter((b) => b.id !== id);
      setBookings(updatedBookings);
      localStorage.setItem("dental_bookings", JSON.stringify(updatedBookings));
    }
  };

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.phone.includes(searchTerm);
    const matchesStatus = filterStatus === "all" || b.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Sidebar / Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500 hover:text-slate-900"
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h1 className="font-serif font-bold text-lg text-slate-900">
                  Admin Dashboard
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={generateTestData}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors border border-brand-200"
              >
                <Calendar className="w-4 h-4" />
                Générer Tests 2025
              </button>
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-medium text-sm">
                AD
              </div>
              <button 
                onClick={handleLogout} 
                className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" 
                title="Déconnexion"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Demandes
              </p>
              <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">En attente</p>
              <p className="text-2xl font-bold text-slate-900">
                {stats.pending}
              </p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Confirmés</p>
              <p className="text-2xl font-bold text-slate-900">
                {stats.confirmed}
              </p>
            </div>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher un patient ou téléphone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none text-sm"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-5 h-5 text-slate-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none text-sm bg-white"
            >
              <option value="all">Tous les statuts</option>
              <option value="pending">En attente</option>
              <option value="confirmed">Confirmé</option>
              <option value="cancelled">Annulé</option>
            </select>
          </div>
        </div>

        {/* Bookings List */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-medium text-slate-500">
                  <th className="px-6 py-4">Patient</th>
                  <th className="px-6 py-4">Service</th>
                  <th className="px-6 py-4">Date de demande</th>
                  <th className="px-6 py-4">Statut</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredBookings.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-slate-500"
                    >
                      Aucune demande de rendez-vous trouvée.
                    </td>
                  </tr>
                ) : (
                  filteredBookings.map((booking) => (
                    <tr
                      key={booking.id}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center font-bold text-sm">
                            {booking.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">
                              {booking.name}
                            </p>
                            <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                              <Phone className="w-3 h-3" />
                              {booking.phone}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Activity className="w-4 h-4 text-slate-400" />
                          <span className="text-sm text-slate-700">
                            {booking.service}
                          </span>
                        </div>
                        {booking.message && (
                          <p
                            className="text-xs text-slate-500 mt-1 max-w-xs truncate"
                            title={booking.message}
                          >
                            "{booking.message}"
                          </p>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Calendar className="w-4 h-4 text-slate-400" />
                          {format(
                            new Date(booking.date),
                            "dd MMM yyyy à HH:mm",
                            { locale: fr },
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                            booking.status === "pending"
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : booking.status === "confirmed"
                                ? "bg-green-50 text-green-700 border-green-200"
                                : "bg-red-50 text-red-700 border-red-200"
                          }`}
                        >
                          {booking.status === "pending" && "En attente"}
                          {booking.status === "confirmed" && "Confirmé"}
                          {booking.status === "cancelled" && "Annulé"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {booking.status !== "confirmed" && (
                            <button
                              onClick={() =>
                                updateStatus(booking.id, "confirmed")
                              }
                              className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                              title="Confirmer"
                            >
                              <CheckCircle2 className="w-5 h-5" />
                            </button>
                          )}
                          {booking.status !== "cancelled" && (
                            <button
                              onClick={() =>
                                updateStatus(booking.id, "cancelled")
                              }
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Annuler"
                            >
                              <XCircle className="w-5 h-5" />
                            </button>
                          )}
                          <button
                            onClick={() => deleteBooking(booking.id)}
                            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors ml-2"
                            title="Supprimer"
                          >
                            <span className="text-xs font-medium">
                              Supprimer
                            </span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
