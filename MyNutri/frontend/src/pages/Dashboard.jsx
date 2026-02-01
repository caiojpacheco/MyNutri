import React, { useEffect, useState } from 'react';
import { getDashboardData } from '../services/api';
import PatientForm from './PatientForm';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Activity, Utensils, TrendingUp } from 'lucide-react';

export default function Dashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const result = await getDashboardData();
            setData(result);
        } catch (error) {
            console.error('Erro ao buscar dados', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (loading) return <div className="flex justify-center items-center h-screen">Carregando...</div>;

    if (!data?.hasData) {
        return (
            <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="bg-white overflow-hidden shadow-xl sm:rounded-lg p-8 text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Bem-vindo ao MyNutri!</h2>
                    <p className="text-gray-600 mb-8">Para começar, precisamos conhecer você melhor.</p>
                    <PatientForm onComplete={fetchData} />
                </div>
            </div>
        );
    }

    const { patient, dietPlan, weightHistory } = data;
    const meals = JSON.parse(dietPlan.mealsJson);

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Activity className="h-8 w-8 text-primary" />
                            <span className="ml-2 text-xl font-bold text-gray-900">MyNutri</span>
                        </div>
                        <div className="flex items-center">
                            <span className="text-gray-700">Olá, {patient.name}</span>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
                    <div className="bg-white overflow-hidden shadow rounded-lg p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                                <Utensils className="h-6 w-6 text-green-600" />
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 truncate">Calorias Diárias</dt>
                                    <dd className="text-lg font-medium text-gray-900">{Math.round(dietPlan.totalCalories)} kcal</dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white overflow-hidden shadow rounded-lg p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-blue-100 rounded-md p-3">
                                <TrendingUp className="h-6 w-6 text-blue-600" />
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 truncate">Peso Atual</dt>
                                    <dd className="text-lg font-medium text-gray-900">{patient.currentWeight} kg</dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white overflow-hidden shadow rounded-lg p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-yellow-100 rounded-md p-3">
                                <Activity className="h-6 w-6 text-yellow-600" />
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 truncate">Meta</dt>
                                    <dd className="text-lg font-medium text-gray-900">{patient.targetWeight} kg</dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Diet Plan */}
                    <div className="bg-white shadow rounded-lg p-6">
                        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Sua Dieta Personalizada</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between text-sm text-gray-500 mb-4">
                                <span>Proteínas: {Math.round(dietPlan.proteinGrams)}g</span>
                                <span>Carboidratos: {Math.round(dietPlan.carbGrams)}g</span>
                                <span>Gorduras: {Math.round(dietPlan.fatGrams)}g</span>
                            </div>
                            {meals.map((meal, index) => (
                                <div key={index} className="border-l-4 border-primary pl-4 py-2 bg-gray-50 rounded-r-md">
                                    <div className="flex justify-between">
                                        <h4 className="font-medium text-gray-900">{meal.name}</h4>
                                        <span className="text-xs font-semibold bg-green-100 text-green-800 px-2 py-1 rounded-full">{meal.calories} kcal</span>
                                    </div>
                                    <p className="text-sm text-gray-600 mt-1">{meal.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Evolution Chart */}
                    <div className="bg-white shadow rounded-lg p-6">
                        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Evolução de Peso</h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={weightHistory}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" />
                                    <YAxis domain={['dataMin - 5', 'dataMax + 5']} />
                                    <Tooltip />
                                    <Legend />
                                    <Line type="monotone" dataKey="weight" stroke="#10B981" activeDot={{ r: 8 }} name="Peso (kg)" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-4 text-center">
                            <button onClick={() => alert('Funcionalidade de atualizar peso em breve!')} className="text-sm text-primary hover:text-green-700 font-medium">
                                + Registrar nova pesagem
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
