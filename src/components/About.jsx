import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Users, Star, Truck, Map, Navigation } from 'lucide-react'

export default function About() {
  const stats = [
    { number: '500+', label: 'Quilômetros de Rodovias', icon: Map },
    { number: '50+', label: 'Projetos Entregues', icon: Star },
    { number: '15+', label: 'Anos de Experiência', icon: Shield },
    { number: '100+', label: 'Clientes Satisfeitos', icon: Users }
  ]

  const values = [
    {
      icon: Shield,
      title: 'Segurança',
      description: 'Priorizamos a segurança em todos os aspectos de nossos projetos, desde o planejamento até a execução final.'
    },
    {
      icon: Star,
      title: 'Qualidade',
      description: 'Comprometimento com a excelência técnica e uso de materiais de primeira linha em todas as construções.'
    },
    {
      icon: Users,
      title: 'Experiência',
      description: 'Equipe altamente qualificada com mais de 15 anos de experiência no setor rodoviário brasileiro.'
    },
    {
      icon: Navigation,
      title: 'Inovação',
      description: 'Utilizamos as mais modernas tecnologias de construção e planejamento para resultados superiores.'
    }
  ]

  return (
    <section id="about" className="section-padding bg-secondary-50">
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
            Sobre a <span className="gradient-text">RodoviasBR</span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Somos especialistas em desenvolvimento de infraestrutura rodoviária no Brasil, 
            conectando cidades e estados com soluções seguras, duráveis e sustentáveis.
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-secondary-800">
                Construindo o Futuro das Rodovias Brasileiras
              </h3>
              
              <div className="space-y-4 text-lg text-secondary-600 leading-relaxed">
                <p>
                  Com mais de 15 anos de experiência no setor rodoviário, a RodoviasBR se 
                  estabeleceu como referência nacional em projetos de infraestrutura de transporte. 
                  Nossa missão é conectar o Brasil através de rodovias seguras e eficientes.
                </p>
                
                <p>
                  Nossos projetos abrangem desde estudos de viabilidade até a execução completa 
                  de obras rodoviárias, sempre priorizando a sustentabilidade ambiental e o 
                  desenvolvimento econômico das regiões atendidas.
                </p>
                
                <p>
                  Acreditamos que uma infraestrutura rodoviária de qualidade é fundamental para 
                  o crescimento do país, facilitando o transporte de pessoas e mercadorias, 
                  e promovendo a integração nacional.
                </p>
              </div>
            </div>

            <motion.div
              className="flex items-center space-x-4 p-6 bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl border-l-4 border-primary-500"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex-shrink-0">
                <Truck className="w-12 h-12 text-primary-600" />
              </div>
              <div>
                <h4 className="font-semibold text-secondary-800 text-lg">Nossa Visão</h4>
                <p className="text-secondary-600">
                  Ser a empresa líder em soluções rodoviárias sustentáveis no Brasil.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-primary-600 to-secondary-800 rounded-3xl p-8 relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-highway-pattern opacity-10"></div>
              
              {/* Content */}
              <div className="relative z-10 text-white text-center space-y-6">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto backdrop-blur-sm">
                  <Navigation className="w-10 h-10 text-white" />
                </div>
                
                <h4 className="text-2xl font-bold">Tecnologia Avançada</h4>
                
                <p className="text-primary-100 leading-relaxed">
                  Utilizamos as mais modernas tecnologias de construção, incluindo 
                  sistemas de georreferenciamento, materiais sustentáveis e 
                  técnicas de pavimentação de última geração.
                </p>
                
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="text-2xl font-bold text-accent-400">GPS</div>
                    <div className="text-sm text-primary-100">Precisão Total</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="text-2xl font-bold text-accent-400">3D</div>
                    <div className="text-sm text-primary-100">Modelagem</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl p-8 text-center shadow-lg card-hover border border-secondary-100"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-secondary-800 mb-2">{stat.number}</div>
              <div className="text-secondary-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values Section */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg card-hover border border-secondary-100 h-full flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center mb-4">
                <value.icon className="w-6 h-6 text-white" />
              </div>
              
              <h4 className="text-xl font-bold text-secondary-800 mb-3">{value.title}</h4>
              
              <p className="text-secondary-600 leading-relaxed flex-grow">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}