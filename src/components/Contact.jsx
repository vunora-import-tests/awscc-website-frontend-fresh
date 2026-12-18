import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Clock, Send, MessageCircle, Users, Calendar, CheckCircle } from 'lucide-react';
import { fetchPage, useFields, useVunoraEditScope } from '../lib/vunora';

const Contact = () => {
  const { data: cmsPage } = fetchPage('app');
  const f = useFields(cmsPage);
  useVunoraEditScope(cmsPage, "src/components/Contact.jsx");
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.target);
    
    try {
      const response = await fetch('https://formsubmit.co/awscloudclub.sharda.university@gmail.com', {
        method: 'POST',
        body: formData
      });
      
      if (response.ok) {
        setShowSuccess(true);
        e.target.reset();
        setTimeout(() => setShowSuccess(false), 5000);
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };
  const contactInfo = [
    {
      icon: Mail,
      title: (f.contact_text_2 ?? 'Email Us'),
      info: (f.contact_text_3 ?? 'awscloudclub.sharda.university@gmail.com'),
      description: (f.contact_text_4 ?? 'Send us your queries anytime')
    },
    {
      icon: MapPin,
      title: (f.contact_text_5 ?? 'Visit Us'),
      info: (f.contact_text_6 ?? 'Sharda University, Greater Noida'),
      description: (f.contact_text_7 ?? 'Plot No. 32-34, Knowledge Park III')
    },
    {
      icon: Clock,
      title: (f.contact_text_8 ?? 'Meet us anytime on discord'),
      info: 'https://discord.gg/Eys77mrks5',
      description: (f.contact_text_9 ?? 'Regular club meetings and activities')
    }
  ];

  const quickActions = [
    {
      icon: MessageCircle,
      title: (f.contact_text_10 ?? 'Join Discord'),
      description: (f.contact_text_11 ?? 'Chat with community members'),
      link: 'https://discord.gg/Eys77mrks5',
      color: 'from-indigo-500 to-purple-600'
    },
    {
      icon: Users,
      title: (f.contact_text_12 ?? 'Join WhatsApp'),
      description: (f.contact_text_13 ?? 'Get quick updates'),
      link: 'https://chat.whatsapp.com/IVxC3m2QF3t3W66dEswyyJ',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Calendar,
      title: (f.contact_text_14 ?? 'Meetup Events'),
      description: (f.contact_text_15 ?? 'Register for events'),
      link: 'https://www.meetup.com/aws-cloud-club-at-sharda-university',
      color: 'from-red-500 to-pink-600'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 dark:text-white">
            <span className="gradient-text">{f.contact_text_16 ?? 'Get In Touch'}</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {f.contact_para_1 ?? 'Have questions or want to join our community? We\'d love to hear from you!'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8">{f.contact_heading_1 ?? 'Contact Information'}</h3>
            
            <div className="space-y-6 mb-8">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="bg-aws-orange p-3 rounded-lg">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-800 dark:text-white mb-1">{item.title}</h4>
                    <p className="text-aws-orange font-medium mb-1 break-words break-all">{item.info}</p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions */}
            <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-6">{f.contact_heading_2 ?? 'Quick Connect'}</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {quickActions.map((action, index) => (
                <motion.a
                  key={index}
                  href={action.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className={`p-4 bg-gradient-to-r ${action.color} text-white rounded-lg text-center hover:shadow-lg transition-all duration-300`}
                >
                  <action.icon className="w-8 h-8 mx-auto mb-2" />
                  <h5 className="font-semibold mb-1">{action.title}</h5>
                  <p className="text-xs opacity-90">{action.description}</p>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg"
          >
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{f.contact_heading_3 ?? 'Send us a Message'}</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* FormSubmit Configuration */}
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              
              {/* Success Message */}
              {showSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 flex items-center space-x-3"
                >
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="text-green-800 dark:text-green-200 font-medium">{f.contact_para_2 ?? 'Message sent successfully!'}</p>
                    <p className="text-green-600 dark:text-green-300 text-sm">{f.contact_para_3 ?? 'We\'ll get back to you soon.'}</p>
                  </div>
                </motion.div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {f.contact_text_18 ?? 'First Name'}
                  </label>
                  <input
                    type="text"
                    name="first_name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-aws-orange focus:border-transparent transition-all duration-300"
                    placeholder={f.contact_input_placeholder_1 ?? 'Your first name'}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {f.contact_text_19 ?? 'Last Name'}
                  </label>
                  <input
                    type="text"
                    name="last_name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-aws-orange focus:border-transparent transition-all duration-300"
                    placeholder={f.contact_input_placeholder_2 ?? 'Your last name'}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {f.contact_text_20 ?? 'Email Address'}
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-aws-orange focus:border-transparent transition-all duration-300"
                  placeholder={f.contact_input_placeholder_3 ?? 'your.email@example.com'}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {f.contact_text_21 ?? 'Subject'}
                </label>
                <input
                  type="text"
                  name="_subject"
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-aws-orange focus:border-transparent transition-all duration-300"
                  placeholder={f.contact_input_placeholder_4 ?? 'What\'s this about?'}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {f.contact_text_17 ?? 'Message'}
                </label>
                <textarea
                  rows="5"
                  name="message"
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-aws-orange focus:border-transparent transition-all duration-300 resize-none"
                  placeholder={f.contact_textarea_placeholder_1 ?? 'Tell us more about your inquiry...'}
                ></textarea>
              </div>
              
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className={`w-full py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-300 ${
                  isSubmitting 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-aws-orange to-yellow-500 hover:shadow-lg'
                } text-white`}
              >
                <Send className={`w-5 h-5 ${isSubmitting ? 'animate-pulse' : ''}`} />
                <span>{isSubmitting ? (f.contact_text_22 ?? 'Sending...') : (f.contact_text_23 ?? 'Send Message')}</span>
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Map or Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg text-center"
        >
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">{f.contact_heading_4 ?? 'Visit Our Campus'}</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            {f.contact_para_4 ?? 'Located in the heart of Greater Noida, Sharda University provides a vibrant environment for learning and innovation. Join us for our regular meetups and events!'}
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
              <MapPin className="w-5 h-5 text-aws-orange" />
              <span>{f.contact_text_24 ?? 'Knowledge Park III, Greater Noida, UP 201310'}</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
              <Phone className="w-5 h-5 text-aws-orange" />
              <span>{f.contact_text_25 ?? '+91-120-4570000'}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
