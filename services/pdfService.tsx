import { Document, Page, Text, View, Link, StyleSheet, Font } from '@react-pdf/renderer'
import type { ResumeData, Contact } from '@/types/resume'

const CONTACT_PREFIXES: Partial<Record<Contact['type'], string>> = {
  github: 'github.com/',
  linkedin: 'linkedin.com/in/',
}

function formatContactValue(contact: Contact): string {
  const prefix = CONTACT_PREFIXES[contact.type]
  if (prefix && contact.value) {
    return `${prefix}${contact.value}`
  }
  return contact.value
}

function getContactHref(contact: Contact): string | undefined {
  if (!contact.value) return undefined

  switch (contact.type) {
    case 'email': return `mailto:${contact.value}`
    case 'phone': return undefined
    case 'github': return `https://github.com/${contact.value}`
    case 'linkedin': return `https://linkedin.com/in/${contact.value}`
    case 'website': return contact.value.startsWith('http') ? contact.value : `https://${contact.value}`
    default: return undefined
  }
}

Font.register({
  family: 'Helvetica',
  fonts: [
    { src: 'Helvetica' },
    { src: 'Helvetica-Bold', fontWeight: 'bold' },
  ],
})

const styles = StyleSheet.create({
  page: {
    padding: '10mm',
    fontFamily: 'Helvetica',
    fontSize: 10,
    lineHeight: 1.5,
    color: '#24292f',
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: '#d0d7de',
    paddingBottom: 8,
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  role: {
    fontSize: 11,
    color: '#6e7781',
    marginBottom: 6,
  },
  contactRow: {
    flexDirection: 'column',
    gap: 2,
  },
  contactItem: {
    fontSize: 9,
    color: '#6e7781',
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#d0d7de',
    paddingBottom: 4,
    marginBottom: 8,
    marginTop: 12,
  },
  text: {
    fontSize: 10,
    color: '#57606a',
    marginBottom: 4,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  entryTitle: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  entryPeriod: {
    fontSize: 9,
    color: '#6e7781',
  },
  bulletItem: {
    fontSize: 10,
    color: '#57606a',
    marginLeft: 12,
    marginBottom: 2,
  },
  skillRow: {
    flexDirection: 'row',
    marginBottom: 2,
  },
  skillCategory: {
    fontSize: 10,
    fontWeight: 'bold',
    marginRight: 4,
  },
  skillItems: {
    fontSize: 10,
    color: '#57606a',
    flex: 1,
  },
  link: {
    fontSize: 9,
    color: '#0969da',
    textDecoration: 'none',
  },
  projectLink: {
    fontSize: 10,
    color: '#0969da',
    textDecoration: 'none',
    marginBottom: 2,
  },
  entry: {
    marginBottom: 8,
  },
  projectTechs: {
    fontSize: 9,
    color: '#0969da',
    marginBottom: 2,
  },
})

function ResumePDF({ data }: { data: ResumeData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.header.name}</Text>
          <Text style={styles.role}>{data.header.title}</Text>
          <View style={styles.contactRow}>
            {data.header.contacts.map((contact) => {
              const href = getContactHref(contact)
              const label = formatContactValue(contact)
              return href ? (
                <Link key={contact.type} src={href} style={styles.link}>
                  {label}
                </Link>
              ) : (
                <Text key={contact.type} style={styles.contactItem}>
                  {label}
                </Text>
              )
            })}
          </View>
        </View>

        <View>
          <Text style={styles.sectionTitle}>Sobre mim</Text>
          <Text style={styles.text}>{data.about}</Text>
        </View>

        <View>
          <Text style={styles.sectionTitle}>Experiência Profissional</Text>
          {data.experiences.map((exp) => (
            <View key={exp.id} style={styles.entry} wrap={false}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryTitle}>
                  {exp.role} — {exp.company}
                </Text>
                <Text style={styles.entryPeriod}>{exp.period}</Text>
              </View>
              {exp.items.map((item, i) => (
                <Text key={i} style={styles.bulletItem}>
                  • {item}
                </Text>
              ))}
            </View>
          ))}
        </View>

        <View>
          <Text style={styles.sectionTitle}>Formação</Text>
          {data.education.map((edu) => (
            <View key={edu.id} style={styles.entry} wrap={false}>
              <Text style={styles.entryTitle}>
                {edu.course} — {edu.institution}, {edu.location}
              </Text>
              <Text style={styles.text}>Concluído em {edu.period}.</Text>
            </View>
          ))}
        </View>

        <View>
          <Text style={styles.sectionTitle}>Habilidades Técnicas</Text>
          {data.skills.map((skill) => (
            <View key={skill.id} style={styles.skillRow}>
              <Text style={styles.skillCategory}>{skill.category}:</Text>
              <Text style={styles.skillItems}>{skill.items}</Text>
            </View>
          ))}
        </View>

        <View>
          <Text style={styles.sectionTitle}>Projetos</Text>
          {data.projects.map((project) => (
            <View key={project.id} style={styles.entry} wrap={false}>
              <Text style={styles.entryTitle}>
                {project.name}
                {project.technologies ? (
                  <Text style={styles.projectTechs}> | {project.technologies}</Text>
                ) : null}
              </Text>
              <Text style={styles.text}>{project.description}</Text>
              {project.link && (
                <Link src={project.link.startsWith('http') ? project.link : `https://${project.link}`} style={styles.projectLink}>
                  {project.link}
                </Link>
              )}
            </View>
          ))}
        </View>
      </Page>
    </Document>
  )
}

export { ResumePDF, formatContactValue, getContactHref }
