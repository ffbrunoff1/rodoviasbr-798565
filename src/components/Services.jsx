import React from 'react'
import { motion } from 'framer-motion'
import { Truck, Map, Shield, Navigation, Check, Star, Clock } from 'lucide-react'

export default function Services() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const services = [
    {
      icon: Map,
      title: 'Planejamento Rodoviário',
      description: 'Estudos de viabilidade, projeto geométrico e análise de tráfego para otimização de rotas.',
      features: [
        'Análise topográfica detalhada',
        'Estudos de impacto ambiental',
        'Modelagem 3D do projeto',
        'Cronograma de execução'
      ],
      highlight: 'Projetos personalizados'
    },
    {
      icon: Truck,
      title: 'Construção de Rodovias',
      description: 'Execução completa de obras rodoviárias com tecnologia avançada e materiais de qualidade.',
      features: [
        'Pavimentação asfáltica',
        'Sistemas de drenagem',
        'Sinalização horizontal e vertical',
        'Obras de arte especiais'
      ],
      highlight: 'Tecnologia de ponta'
    },
    {
      icon: Shield,
      title: 'Manutenção e Conservação',
      description: 'Serviços especializados para manter suas rodovias em perfeito estado de conservação.',
      features: [
        'Recuperação de pavimento',
        'Limpeza de drenagem',
        'Manutenção de sinalização',
        'Controle de vegetação'
      ],
      highlight: 'Monitoramento 24h'
    },
    {
      icon: Navigation,
      title: 'Consultoria Técnica',
      description: 'Assessoria especializada em projetos rodoviários e adequação às normas técnicas.',
      features: [
        'Auditoria de projetos',
        'Adequação às normas DNIT',
        'Otimização de custos',
        'Gestão de qualidade'
      ],
      highlight: 'Expertise comprovada'
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Análise e Planejamento',
      description: 'Estudamos detalhadamente o projeto, analisando viabilidade técnica e ambiental.'
    },
    {
      step: '02',
      title: 'Projeto Executivo',
      description: 'Desenvolvemos o projeto completo com especificações técnicas detalhadas.'
    },
    {
      step: '03',
      title: 'Execução',
      description: 'Realizamos a construção seguindo rigorosamente os padrões de qualidade.'
    },
    {
      step: '04',
      title: 'Entrega e Manutenção',
      description: 'Entregamos a obra e oferecemos suporte de manutenção contínua.'
    }
  ]

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-secondary-800 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Nossos <span className="gradient-text">Serviços</span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Oferecemos soluções completas em infraestrutura rodoviária, desde o planejamento 
            até a manutenção, com foco na qualidade e sustentabilidade.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid lg:grid-cols-2 gap-8 mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-xl border border-secondary-100 card-hover h-full flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-secondary-800 mb-2">{service.title}</h3>
                  <div className="inline-block bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm font-medium">
                    {service.highlight}
                  </div>
                </div>
              </div>

              <p className="text-secondary-600 text-lg leading-relaxed mb-6 flex-grow">
                {service.description}
              </p>

              <div className="space-y-3 mb-8">
                {service.features.map((feature, featureIndex) => (
                  <motion.div
                    key={featureIndex}
                    className="flex items-center space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: (index * 0.1) + (featureIndex * 0.1) }}
                    viewport={{ once: true }}
                  >
                    <div className="flex-shrink-0 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-secondary-700">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto">
                <motion.button
                  onClick={() => scrollToSection('contact')}
                  className="w-full btn-primary"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Solicitar Orçamento
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Process Section */}
        <motion.div
          className="bg-gradient-to-br from-secondary-50 to-primary-50 rounded-3xl p-8 md:p-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-secondary-800 mb-4">
              Nosso Processo de Trabalho
            </h3>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Seguimos uma metodologia estruturada para garantir a excelência em cada etapa do projeto.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {/* Connector Line */}
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary-300 to-accent-300 transform translate-x-4 z-0"></div>
                )}

                <div className="relative bg-white rounded-xl p-6 shadow-lg border border-secondary-100 card-hover h-full flex flex-col">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                    <span className="text-2xl font-bold text-white">{step.step}</span>
                  </div>
                  
                  <h4 className="text-xl font-bold text-secondary-800 text-center mb-3">
                    {step.title}
                  </h4>
                  
                  <p className="text-secondary-600 text-center leading-relaxed flex-grow">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-primary-600 to-secondary-800 rounded-2xl p-8 md:p-12 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-highway-pattern opacity-10"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Pronto para Começar seu Projeto?
              </h3>
              
              <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                Nossa equipe está pronta para transformar suas ideias em realidade. 
                Entre em contato e solicite um orçamento personalizado.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  onClick={() => scrollToSection('contact')}
                  className="bg-accent-500 hover:bg-accent-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Solicitar Orçamento
                </motion.button>
                
                <motion.button
                  onClick={() => scrollToSection('about')}
                  className="bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Saiba Mais
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}