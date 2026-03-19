/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Calendar, 
  Users, 
  Bell, 
  Plus, 
  Search, 
  ChevronRight, 
  MapPin, 
  Clock, 
  Info, 
  Layout, 
  Settings,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Clock3,
  Mail,
  MoreVertical,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Event, Guest } from './types';
import { FAQ_DATA } from './constants';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'events' | 'faq' | 'settings'>('dashboard');
  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      title: 'Lançamento de Produto 2026',
      date: '2026-04-15',
      startTime: '14:00',
      endTime: '18:00',
      location: 'Centro de Convenções, São Paulo',
      description: 'Evento de lançamento da nova linha de produtos tecnológicos.',
      dressCode: 'Business Casual',
      remindersEnabled: true,
      guests: [
        { id: 'g1', name: 'Ana Silva', email: 'ana@example.com', status: 'confirmed' },
        { id: 'g2', name: 'Bruno Costa', email: 'bruno@example.com', status: 'pending' },
        { id: 'g3', name: 'Carla Dias', email: 'carla@example.com', status: 'declined' },
      ]
    },
    {
      id: '2',
      title: 'Workshop Design Thinking',
      date: '2026-05-10',
      startTime: '09:00',
      endTime: '17:00',
      location: 'Hub de Inovação',
      description: 'Workshop prático sobre metodologias ágeis e design thinking.',
      dressCode: 'Casual',
      remindersEnabled: false,
      guests: [
        { id: 'g4', name: 'Daniel Oliveira', email: 'daniel@example.com', status: 'confirmed' },
      ]
    }
  ]);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = useMemo(() => {
    return events.filter(e => 
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.location.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [events, searchQuery]);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-2xl tracking-tight">
            <Calendar className="w-8 h-8" />
            <span>EventEase</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <NavItem 
            icon={<Layout className="w-5 h-5" />} 
            label="Dashboard" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
          />
          <NavItem 
            icon={<Calendar className="w-5 h-5" />} 
            label="Meus Eventos" 
            active={activeTab === 'events'} 
            onClick={() => setActiveTab('events')} 
          />
          <NavItem 
            icon={<HelpCircle className="w-5 h-5" />} 
            label="FAQ / Ajuda" 
            active={activeTab === 'faq'} 
            onClick={() => setActiveTab('faq')} 
          />
          <NavItem 
            icon={<Settings className="w-5 h-5" />} 
            label="Configurações" 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')} 
          />
        </nav>

        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold">
              VF
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">Victor Ferreira</p>
              <p className="text-xs text-slate-500 truncate">Organizador</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-bottom border-slate-200 flex items-center justify-between px-8 z-10">
          <h1 className="text-xl font-semibold text-slate-800">
            {activeTab === 'dashboard' && 'Visão Geral'}
            {activeTab === 'events' && 'Gerenciar Eventos'}
            {activeTab === 'faq' && 'Perguntas Frequentes'}
            {activeTab === 'settings' && 'Configurações da Conta'}
          </h1>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Buscar eventos..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-indigo-500 w-64 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setIsCreateModalOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all shadow-sm active:scale-95"
            >
              <Plus className="w-4 h-4" />
              Criar Evento
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <StatCard icon={<Calendar className="text-indigo-600" />} label="Eventos Ativos" value={events.length.toString()} />
                  <StatCard icon={<Users className="text-emerald-600" />} label="Total de Convidados" value={events.reduce((acc, e) => acc + e.guests.length, 0).toString()} />
                  <StatCard icon={<Bell className="text-amber-600" />} label="Lembretes Enviados" value="124" />
                </div>

                {/* Recent Events */}
                <section>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-slate-800">Próximos Eventos</h2>
                    <button onClick={() => setActiveTab('events')} className="text-sm text-indigo-600 hover:underline font-medium">Ver todos</button>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {filteredEvents.slice(0, 4).map(event => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                </section>
              </motion.div>
            )}

            {activeTab === 'events' && (
              <motion.div 
                key="events"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-slate-50">
                      <Filter className="w-4 h-4" />
                      Filtros
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Evento</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Data & Local</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Convidados</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {filteredEvents.map(event => (
                        <tr key={event.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-medium text-slate-900">{event.title}</div>
                            <div className="text-xs text-slate-500 truncate max-w-[200px]">{event.description}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-1 text-sm text-slate-700">
                              <Calendar className="w-3 h-3" />
                              {new Date(event.date).toLocaleDateString('pt-BR')}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-slate-500">
                              <MapPin className="w-3 h-3" />
                              {event.location}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex -space-x-2">
                              {event.guests.slice(0, 3).map((g, i) => (
                                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                                  {g.name.charAt(0)}
                                </div>
                              ))}
                              {event.guests.length > 3 && (
                                <div className="w-8 h-8 rounded-full border-2 border-white bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold">
                                  +{event.guests.length - 3}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                              event.remindersEnabled ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                            }`}>
                              {event.remindersEnabled ? 'Lembretes Ativos' : 'Lembretes Inativos'}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                              <MoreVertical className="w-4 h-4 text-slate-400" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === 'faq' && (
              <motion.div 
                key="faq"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-4xl mx-auto space-y-8"
              >
                <div className="text-center space-y-2">
                  <h2 className="text-3xl font-bold text-slate-900">Como podemos ajudar?</h2>
                  <p className="text-slate-500">Tudo o que você precisa saber sobre o EventEase.</p>
                </div>

                <div className="space-y-12">
                  {/* Group FAQ by category */}
                  {Array.from(new Set(FAQ_DATA.map(f => f.category))).map(category => (
                    <div key={category} className="space-y-4">
                      <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-widest border-b border-indigo-100 pb-2">
                        {category}
                      </h3>
                      <div className="grid gap-4">
                        {FAQ_DATA.filter(f => f.category === category).map((item, idx) => (
                          <FAQItemComponent key={idx} item={item} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div 
                key="settings"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 p-8 shadow-sm"
              >
                <div className="space-y-8">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Perfil do Organizador</h3>
                    <div className="grid gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">Nome Completo</label>
                        <input type="text" defaultValue="Victor Ferreira" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">E-mail</label>
                        <input type="email" defaultValue="victor@eventease.com" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Preferências de Notificação</h3>
                    <div className="space-y-4">
                      <ToggleItem label="Notificações por E-mail" description="Receba alertas quando convidados confirmarem presença." defaultChecked />
                      <ToggleItem label="Lembretes Automáticos" description="Habilitar envio automático de lembretes por padrão." defaultChecked />
                      <ToggleItem label="Relatórios Semanais" description="Resumo do desempenho e engajamento dos seus eventos." />
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
                    <button className="px-6 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">Cancelar</button>
                    <button className="px-6 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-sm">Salvar Alterações</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Create Event Modal */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCreateModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">Novo Evento</h2>
                <button onClick={() => setIsCreateModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <XCircle className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1 md:col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Título do Evento</label>
                    <input type="text" placeholder="Ex: Casamento de Maria e João" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Data</label>
                    <input type="date" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Local</label>
                    <input type="text" placeholder="Endereço ou Link" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Início</label>
                    <input type="time" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Término</label>
                    <input type="time" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Vestimenta (Dress Code)</label>
                    <input type="text" placeholder="Ex: Esporte Fino" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Descrição / Detalhes</label>
                    <textarea rows={3} placeholder="Conte mais sobre o evento..." className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none" />
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
                <button onClick={() => setIsCreateModalOpen(false)} className="px-6 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-200 transition-colors">Cancelar</button>
                <button className="px-6 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">Criar Evento</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
        active 
          ? 'bg-indigo-50 text-indigo-700' 
          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center">
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
        </div>
      </div>
    </div>
  );
}

function EventCard({ event }: { event: Event, key?: string }) {
  const confirmedCount = event.guests.filter(g => g.status === 'confirmed').length;
  
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-indigo-200 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className="space-y-1">
          <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{event.title}</h3>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(event.date).toLocaleDateString('pt-BR')}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {event.startTime}</span>
          </div>
        </div>
        <button className="p-2 hover:bg-slate-50 rounded-lg transition-colors">
          <ChevronRight className="w-5 h-5 text-slate-300" />
        </button>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-600 mb-6">
        <MapPin className="w-3 h-3 text-slate-400" />
        <span className="truncate">{event.location}</span>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-1.5">
            {event.guests.slice(0, 3).map((g, i) => (
              <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[8px] font-bold">
                {g.name.charAt(0)}
              </div>
            ))}
          </div>
          <span className="text-[10px] font-medium text-slate-500">{confirmedCount}/{event.guests.length} Confirmados</span>
        </div>
        
        {event.remindersEnabled && (
          <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
            <Bell className="w-3 h-3" />
            Lembretes OK
          </div>
        )}
      </div>
    </div>
  );
}

function FAQItemComponent({ item }: { item: typeof FAQ_DATA[0], key?: number | string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all hover:border-indigo-200">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between text-left"
      >
        <div className="space-y-1">
          <p className="text-sm font-semibold text-slate-900">{item.question.pt}</p>
          <p className="text-xs text-slate-400 italic">{item.question.en}</p>
        </div>
        <ChevronRight className={`w-5 h-5 text-slate-300 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-6 pb-6"
          >
            <div className="pt-4 border-t border-slate-50 space-y-3">
              <p className="text-sm text-slate-600 leading-relaxed">{item.answer.pt}</p>
              <p className="text-xs text-slate-500 leading-relaxed italic">{item.answer.en}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ToggleItem({ label, description, defaultChecked = false }: { label: string, description: string, defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex-1">
        <p className="text-sm font-medium text-slate-900">{label}</p>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
      <button 
        onClick={() => setChecked(!checked)}
        className={`w-11 h-6 rounded-full transition-colors relative ${checked ? 'bg-indigo-600' : 'bg-slate-200'}`}
      >
        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${checked ? 'left-6' : 'left-1'}`} />
      </button>
    </div>
  );
}
