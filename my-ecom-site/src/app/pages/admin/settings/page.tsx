// pages/admin/settings.tsx
'use client';

import { useState } from 'react';
import AdminSidebar from "@/app/Component/Admin/Sidebar/AdminSidebar";
import Navbar from "@/app/Component/Navbar/Navbar";
import { FaSave, FaCog,} from 'react-icons/fa';
import AdminSetting from './Components/AdminSetting';
import UserSetting from './Components/UserSetting';



export default function SettingsPage(): React.ReactElement {
    // State for active tab
    const [activeTab, setActiveTab] = useState('general');

    // General Settings
    const [generalSettings, setGeneralSettings] = useState({
        storeName: 'Mes Store',
        storeEmail: 'contact@messtore.com',
        currency: 'USD',
        language: 'English',
    });

    // Product Settings
    const [productSettings, setProductSettings] = useState({
        stockManagement: true,
        lowStockThreshold: 10,
        hideOutOfStock: false,
    });

    // Payment Settings
    const [paymentSettings, setPaymentSettings] = useState({
        paypalEnabled: true,
        stripeEnabled: false,
        codEnabled: true,
        minOrderAmount: 0,
    });

    // Shipping Settings
    const [shippingSettings, setShippingSettings] = useState({
        flatRateEnabled: true,
        flatRateCost: 5.99,
        freeShippingThreshold: 50,
    });

    // User Settings (Customer-related)
    const [userSettings, setUserSettings] = useState({
        guestCheckout: true,
        requireEmailVerification: false,
    });



    // Content Settings
    const [contentSettings, setContentSettings] = useState({
        metaTitle: 'Mes Store - Best E-commerce',
        metaDescription: 'Shop the best products at Mes Store.',
    });

    // Marketing Settings
    const [marketingSettings, setMarketingSettings] = useState({
        discountCode: 'SAVE10',
        discountValue: 10,
        newsletterEnabled: true,
    });

    // Analytics Settings
    const [analyticsSettings, setAnalyticsSettings] = useState({
        googleAnalyticsId: 'UA-XXXXX-Y',
    });

    // Security Settings
    const [securitySettings, setSecuritySettings] = useState({
        twoFactorAuth: false,
        sessionTimeout: 30, // minutes
    });

    // Tab options
    const tabs = [
        'general',
        'products',
        'payments',
        'shipping',
        'users',
        'admins', // New tab for admin management
        'content',
        'marketing',
        'analytics',
        'security',
    ];

    // Handle form submission (mock save)
    const handleSave = (section: string) => {
        switch (section) {
            case 'general':
                if (!generalSettings.storeName || !generalSettings.storeEmail) {
                    alert('Please fill in all required fields.');
                    return;
                }
                console.log('Saving General Settings:', generalSettings);
                alert('General settings saved!');
                break;
            case 'products':
                console.log('Saving Product Settings:', productSettings);
                alert('Product settings saved!');
                break;
            case 'payments':
                console.log('Saving Payment Settings:', paymentSettings);
                alert('Payment settings saved!');
                break;
            case 'shipping':
                console.log('Saving Shipping Settings:', shippingSettings);
                alert('Shipping settings saved!');
                break;
            case 'users':
                console.log('Saving User Settings:', userSettings);
                alert('User settings saved!');
                break;
            case 'content':
                console.log('Saving Content Settings:', contentSettings);
                alert('Content settings saved!');
                break;
            case 'marketing':
                if (!marketingSettings.discountCode) {
                    alert('Please enter a discount code.');
                    return;
                }
                console.log('Saving Marketing Settings:', marketingSettings);
                alert('Marketing settings saved!');
                break;
            case 'analytics':
                console.log('Saving Analytics Settings:', analyticsSettings);
                alert('Analytics settings saved!');
                break;
            case 'security':
                console.log('Saving Security Settings:', securitySettings);
                alert('Security settings saved!');
                break;
            default:
                console.log('No save handler for this section yet');
        }
    };

    // Admin Management Functions



    return (
        <main className="flex min-h-screen bg-gray-100 dark:bg-zinc-900">
            <span className="sticky top-0 h-screen">
                <AdminSidebar />
            </span>

            <div className="flex-1">
                <Navbar />

                <div className="p-8 max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-8 flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <FaCog className="text-pink-600 text-3xl" />
                            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                                Settings
                            </h1>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex flex-wrap gap-2 mb-8 bg-white dark:bg-zinc-800 rounded-xl p-2 shadow-lg">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300
                  ${activeTab === tab
                                        ? 'bg-pink-600 text-white shadow-md'
                                        : 'text-gray-600 dark:text-gray-300 hover:bg-pink-50 dark:hover:bg-zinc-700 hover:text-pink-600'}`}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Settings Content */}
                    <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
                        {activeTab === 'general' && (
                            <div>
                                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
                                    General Settings
                                </h2>
                                <form className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Store Name
                                        </label>
                                        <input
                                            type="text"
                                            value={generalSettings.storeName}
                                            onChange={(e) => setGeneralSettings({ ...generalSettings, storeName: e.target.value })}
                                            className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Store Email
                                        </label>
                                        <input
                                            type="email"
                                            value={generalSettings.storeEmail}
                                            onChange={(e) => setGeneralSettings({ ...generalSettings, storeEmail: e.target.value })}
                                            className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Currency
                                        </label>
                                        <select
                                            value={generalSettings.currency}
                                            onChange={(e) => setGeneralSettings({ ...generalSettings, currency: e.target.value })}
                                            className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                                        >
                                            <option value="USD">USD</option>
                                            <option value="EUR">EUR</option>
                                            <option value="GBP">GBP</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Language
                                        </label>
                                        <select
                                            value={generalSettings.language}
                                            onChange={(e) => setGeneralSettings({ ...generalSettings, language: e.target.value })}
                                            className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                                        >
                                            <option value="English">English</option>
                                            <option value="Spanish">Spanish</option>
                                            <option value="French">French</option>
                                        </select>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleSave('general')}
                                        className="flex items-center px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-all duration-300 shadow-md"
                                    >
                                        <FaSave className="mr-2" /> Save Changes
                                    </button>
                                </form>
                            </div>
                        )}

                        {activeTab === 'products' && (
                            <div>
                                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
                                    Product Settings
                                </h2>
                                <form className="space-y-6">
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={productSettings.stockManagement}
                                            onChange={(e) => setProductSettings({ ...productSettings, stockManagement: e.target.checked })}
                                            className="h-5 w-5 text-pink-600 border-gray-300 rounded focus:ring-pink-600"
                                        />
                                        <label className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Enable Stock Management
                                        </label>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Low Stock Threshold
                                        </label>
                                        <input
                                            type="number"
                                            value={productSettings.lowStockThreshold}
                                            onChange={(e) => setProductSettings({ ...productSettings, lowStockThreshold: Number(e.target.value) })}
                                            className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={productSettings.hideOutOfStock}
                                            onChange={(e) => setProductSettings({ ...productSettings, hideOutOfStock: e.target.checked })}
                                            className="h-5 w-5 text-pink-600 border-gray-300 rounded focus:ring-pink-600"
                                        />
                                        <label className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Hide Out-of-Stock Products
                                        </label>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleSave('products')}
                                        className="flex items-center px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-all duration-300 shadow-md"
                                    >
                                        <FaSave className="mr-2" /> Save Changes
                                    </button>
                                </form>
                            </div>
                        )}

                        {activeTab === 'payments' && (
                            <div>
                                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
                                    Payment Settings
                                </h2>
                                <form className="space-y-6">
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={paymentSettings.paypalEnabled}
                                            onChange={(e) => setPaymentSettings({ ...paymentSettings, paypalEnabled: e.target.checked })}
                                            className="h-5 w-5 text-pink-600 border-gray-300 rounded focus:ring-pink-600"
                                        />
                                        <label className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Enable PayPal
                                        </label>
                                    </div>
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={paymentSettings.stripeEnabled}
                                            onChange={(e) => setPaymentSettings({ ...paymentSettings, stripeEnabled: e.target.checked })}
                                            className="h-5 w-5 text-pink-600 border-gray-300 rounded focus:ring-pink-600"
                                        />
                                        <label className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Enable Stripe
                                        </label>
                                    </div>
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={paymentSettings.codEnabled}
                                            onChange={(e) => setPaymentSettings({ ...paymentSettings, codEnabled: e.target.checked })}
                                            className="h-5 w-5 text-pink-600 border-gray-300 rounded focus:ring-pink-600"
                                        />
                                        <label className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Enable Cash on Delivery
                                        </label>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Minimum Order Amount ($)
                                        </label>
                                        <input
                                            type="number"
                                            value={paymentSettings.minOrderAmount}
                                            onChange={(e) => setPaymentSettings({ ...paymentSettings, minOrderAmount: Number(e.target.value) })}
                                            className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleSave('payments')}
                                        className="flex items-center px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-all duration-300 shadow-md"
                                    >
                                        <FaSave className="mr-2" /> Save Changes
                                    </button>
                                </form>
                            </div>
                        )}

                        {activeTab === 'shipping' && (
                            <div>
                                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
                                    Shipping Settings
                                </h2>
                                <form className="space-y-6">
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={shippingSettings.flatRateEnabled}
                                            onChange={(e) => setShippingSettings({ ...shippingSettings, flatRateEnabled: e.target.checked })}
                                            className="h-5 w-5 text-pink-600 border-gray-300 rounded focus:ring-pink-600"
                                        />
                                        <label className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Enable Flat Rate Shipping
                                        </label>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Flat Rate Cost ($)
                                        </label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={shippingSettings.flatRateCost}
                                            onChange={(e) => setShippingSettings({ ...shippingSettings, flatRateCost: Number(e.target.value) })}
                                            className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Free Shipping Threshold ($)
                                        </label>
                                        <input
                                            type="number"
                                            value={shippingSettings.freeShippingThreshold}
                                            onChange={(e) => setShippingSettings({ ...shippingSettings, freeShippingThreshold: Number(e.target.value) })}
                                            className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleSave('shipping')}
                                        className="flex items-center px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-all duration-300 shadow-md"
                                    >
                                        <FaSave className="mr-2" /> Save Changes
                                    </button>
                                </form>
                            </div>
                        )}

                        {activeTab === 'users' && (
                            <div>
                                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
                                    User Settings
                                </h2>
                                <UserSetting />
                            </div>
                        )}

                        {activeTab === 'admins' && (
                            <AdminSetting />
                        )}

                        {activeTab === 'content' && (
                            <div>
                                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
                                    Content Settings
                                </h2>
                                <form className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Meta Title
                                        </label>
                                        <input
                                            type="text"
                                            value={contentSettings.metaTitle}
                                            onChange={(e) => setContentSettings({ ...contentSettings, metaTitle: e.target.value })}
                                            className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Meta Description
                                        </label>
                                        <textarea
                                            value={contentSettings.metaDescription}
                                            onChange={(e) => setContentSettings({ ...contentSettings, metaDescription: e.target.value })}
                                            className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                                            rows={3}
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleSave('content')}
                                        className="flex items-center px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-all duration-300 shadow-md"
                                    >
                                        <FaSave className="mr-2" /> Save Changes
                                    </button>
                                </form>
                            </div>
                        )}

                        {activeTab === 'marketing' && (
                            <div>
                                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
                                    Marketing Settings
                                </h2>
                                <form className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Discount Code
                                        </label>
                                        <input
                                            type="text"
                                            value={marketingSettings.discountCode}
                                            onChange={(e) => setMarketingSettings({ ...marketingSettings, discountCode: e.target.value })}
                                            className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Discount Value (%)
                                        </label>
                                        <input
                                            type="number"
                                            value={marketingSettings.discountValue}
                                            onChange={(e) => setMarketingSettings({ ...marketingSettings, discountValue: Number(e.target.value) })}
                                            className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={marketingSettings.newsletterEnabled}
                                            onChange={(e) => setMarketingSettings({ ...marketingSettings, newsletterEnabled: e.target.checked })}
                                            className="h-5 w-5 text-pink-600 border-gray-300 rounded focus:ring-pink-600"
                                        />
                                        <label className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Enable Newsletter
                                        </label>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleSave('marketing')}
                                        className="flex items-center px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-all duration-300 shadow-md"
                                    >
                                        <FaSave className="mr-2" /> Save Changes
                                    </button>
                                </form>
                            </div>
                        )}

                        {activeTab === 'analytics' && (
                            <div>
                                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
                                    Analytics Settings
                                </h2>
                                <form className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Google Analytics ID
                                        </label>
                                        <input
                                            type="text"
                                            value={analyticsSettings.googleAnalyticsId}
                                            onChange={(e) => setAnalyticsSettings({ ...analyticsSettings, googleAnalyticsId: e.target.value })}
                                            className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleSave('analytics')}
                                        className="flex items-center px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-all duration-300 shadow-md"
                                    >
                                        <FaSave className="mr-2" /> Save Changes
                                    </button>
                                </form>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div>
                                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
                                    Security Settings
                                </h2>
                                <form className="space-y-6">
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={securitySettings.twoFactorAuth}
                                            onChange={(e) => setSecuritySettings({ ...securitySettings, twoFactorAuth: e.target.checked })}
                                            className="h-5 w-5 text-pink-600 border-gray-300 rounded focus:ring-pink-600"
                                        />
                                        <label className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Enable Two-Factor Authentication
                                        </label>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Session Timeout (minutes)
                                        </label>
                                        <input
                                            type="number"
                                            value={securitySettings.sessionTimeout}
                                            onChange={(e) => setSecuritySettings({ ...securitySettings, sessionTimeout: Number(e.target.value) })}
                                            className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleSave('security')}
                                        className="flex items-center px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-all duration-300 shadow-md"
                                    >
                                        <FaSave className="mr-2" /> Save Changes
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}