import React, { useState } from 'react';
import { savePatientData } from '../services/api';

export default function PatientForm({ onComplete, initialData }) {
    const [formData, setFormData] = useState(initialData || {
        name: '',
        age: '',
        gender: 'MALE',
        height: '',
        currentWeight: '',
        targetWeight: '',
        activityLevel: 'SEDENTARY',
        goal: 'LOSE',
        restrictions: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await savePatientData(formData);
            onComplete();
        } catch (error) {
            alert('Erro ao salvar dados.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">Seus Dados</h3>
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Nome</label>
                    <input type="text" name="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Idade</label>
                    <input type="number" name="age" required value={formData.age} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Sexo</label>
                    <select name="gender" value={formData.gender} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm">
                        <option value="MALE">Masculino</option>
                        <option value="FEMALE">Feminino</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Altura (cm)</label>
                    <input type="number" name="height" required value={formData.height} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Peso Atual (kg)</label>
                    <input type="number" step="0.1" name="currentWeight" required value={formData.currentWeight} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Peso Meta (kg)</label>
                    <input type="number" step="0.1" name="targetWeight" required value={formData.targetWeight} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Nível de Atividade</label>
                    <select name="activityLevel" value={formData.activityLevel} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm">
                        <option value="SEDENTARY">Sedentário</option>
                        <option value="LIGHT">Levemente Ativo</option>
                        <option value="MODERATE">Moderadamente Ativo</option>
                        <option value="ACTIVE">Muito Ativo</option>
                        <option value="VERY_ACTIVE">Extremamente Ativo</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Objetivo</label>
                    <select name="goal" value={formData.goal} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm">
                        <option value="LOSE">Emagrecer</option>
                        <option value="MAINTAIN">Manter Peso</option>
                        <option value="GAIN">Ganhar Massa</option>
                    </select>
                </div>
                <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Restrições Alimentares</label>
                    <textarea name="restrictions" rows={3} value={formData.restrictions} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
                </div>
            </div>
            <div className="flex justify-end">
                <button type="submit" className="bg-primary py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                    Gerar Dieta
                </button>
            </div>
        </form>
    );
}
