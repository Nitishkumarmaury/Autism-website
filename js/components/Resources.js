/**
 * Resources Component - Educational materials and support resources
 */

const Resources = () => {
    const [expandedResource, setExpandedResource] = React.useState(null);

    const resources = {
        understanding: {
            title: 'Understanding Autism Spectrum Disorder',
            icon: '🧠',
            items: [
                {
                    title: 'What is Autism Spectrum Disorder?',
                    content: 'Autism Spectrum Disorder (ASD) is a neurodevelopmental condition characterized by persistent difficulties in social communication and interaction, along with restricted, repetitive patterns of behavior, interests, or activities. It\'s a spectrum condition, meaning individuals can present with varying levels of support needs.',
                    tips: [
                        'Autism presents differently in each individual',
                        'Early identification can lead to better outcomes',
                        'Support and interventions can be highly effective',
                        'Many autistic individuals have unique strengths and abilities'
                    ]
                },
                {
                    title: 'Early Signs of Autism',
                    content: 'Early identification of autism spectrum characteristics can lead to timely interventions and support. However, every child develops at their own pace.',
                    tips: [
                        'Difficulty with eye contact or responding to their name',
                        'Challenges with social interaction and understanding social cues',
                        'Preference for repetitive activities or routines',
                        'Delayed speech development or unusual language patterns',
                        'Sensory sensitivities (to sounds, textures, lights)',
                        'Intense focus on specific interests',
                        'Unusual movement patterns or motor skills delays'
                    ]
                },
                {
                    title: 'Myths and Facts',
                    content: 'There are many misconceptions about autism. Here are some important facts:',
                    tips: [
                        'Myth: Autism is caused by vaccines. Fact: Scientific evidence does not support this claim.',
                        'Myth: Autistic people lack emotions. Fact: Autistic individuals experience emotions deeply; they may express them differently.',
                        'Myth: Autism only affects males. Fact: Females are autistic too; diagnosis may be missed due to different presentation.',
                        'Myth: Autism is a disease to be cured. Fact: Autism is a neurological difference; support and acceptance are key.',
                        'Myth: Autistic people cannot succeed. Fact: With appropriate support, autistic individuals can thrive and lead fulfilling lives.',
                        'Myth: All autistic people have savant abilities. Fact: While some autistic people have specific talents, this is not universal.'
                    ]
                }
            ]
        },
        support: {
            title: 'Support Strategies',
            icon: '🤝',
            items: [
                {
                    title: 'Home-Based Support',
                    content: 'Creating a supportive environment at home can significantly help autistic children and their families.',
                    tips: [
                        'Establish predictable routines and visual schedules',
                        'Create a calm, organized environment to reduce sensory overload',
                        'Use clear, direct communication and avoid sarcasm',
                        'Celebrate strengths and special interests',
                        'Break tasks into smaller, manageable steps',
                        'Provide positive reinforcement for desired behaviors',
                        'Allow time for transitions between activities',
                        'Practice social skills in natural contexts'
                    ]
                },
                {
                    title: 'School Support',
                    content: 'Collaborate with educators to ensure your child receives appropriate support at school.',
                    tips: [
                        'Communicate regularly with teachers and school staff',
                        'Request accommodations and modifications as needed',
                        'Ensure sensory needs are addressed (quiet spaces, movement breaks)',
                        'Advocate for appropriate seating arrangements',
                        'Coordinate behavior support strategies between home and school',
                        'Participate in IEP (Individualized Education Program) meetings',
                        'Encourage peer understanding and inclusion',
                        'Monitor for signs of anxiety or bullying'
                    ]
                },
                {
                    title: 'Self-Care for Caregivers',
                    content: 'Supporting an autistic child can be rewarding but also demanding. Taking care of yourself is important.',
                    tips: [
                        'Join support groups for parents and caregivers',
                        'Take breaks and practice stress-management techniques',
                        'Maintain connections with family and friends',
                        'Set realistic expectations and celebrate small victories',
                        'Seek professional support when feeling overwhelmed',
                        'Practice self-compassion and avoid guilt',
                        'Balance caregiving with personal interests',
                        'Consider respite care options for additional support'
                    ]
                }
            ]
        },
        professional: {
            title: 'Professional Resources',
            icon: '👨‍⚕️',
            items: [
                {
                    title: 'When to Seek Professional Evaluation',
                    content: 'Professional evaluation by qualified specialists is important for formal diagnosis and comprehensive support planning.',
                    tips: [
                        'If you have concerns about development, arrange an evaluation',
                        'Seek evaluation from developmental pediatricians or psychologists',
                        'Get formal diagnosis if you suspect autism',
                        'Comprehensive evaluation should include developmental history',
                        'Educational and cognitive assessment may be needed',
                        'Early intervention services are often available to young children',
                        'Different regions have different resources and support systems',
                        'Ask for referrals from your primary care physician'
                    ]
                },
                {
                    title: 'Types of Interventions',
                    content: 'Various evidence-based interventions can support children with autism:',
                    tips: [
                        'Applied Behavior Analysis (ABA) - focuses on skill development',
                        'Speech and Language Therapy - supports communication',
                        'Occupational Therapy - addresses daily living and motor skills',
                        'Physical Therapy - supports gross motor development',
                        'Social Skills Training - helps with peer interaction',
                        'Cognitive Behavioral Therapy (CBT) - addresses anxiety and emotions',
                        'Medication - may help with co-occurring conditions when needed',
                        'Integrated approaches combining multiple therapies often work best'
                    ]
                },
                {
                    title: 'Finding Local Resources',
                    content: 'Many communities have resources and services for families affected by autism.',
                    tips: [
                        'Contact local autism advocacy organizations',
                        'Search for autism centers or clinics in your area',
                        'Check if your region has early intervention programs',
                        'Explore school district special education services',
                        'Look for parent support groups and community organizations',
                        'Research online communities and forums',
                        'Consult with your pediatrician for referrals',
                        'Many organizations offer free or low-cost consultations'
                    ]
                }
            ]
        },
        development: {
            title: 'Developmental Milestones',
            icon: '📈',
            items: [
                {
                    title: 'Social Development',
                    content: 'Understanding typical social development can help identify differences:',
                    tips: [
                        '0-6 months: Smiles and makes eye contact',
                        '6-12 months: Responds to their name, shows interest in caregivers',
                        '12-18 months: Points to show interest, follows simple directions',
                        '18-24 months: Uses words and gestures, engages in simple pretend play',
                        '24-36 months: Engages in turn-taking, shows interest in peers',
                        '3+ years: Develops friendships, understands social rules',
                        'Differences in these areas may warrant further evaluation',
                        'Development varies; some variation is normal'
                    ]
                },
                {
                    title: 'Communication Development',
                    content: 'Communication skills develop across a wide range of timelines:',
                    tips: [
                        '0-3 months: Coos and makes sounds',
                        '3-6 months: Babbles and responds to sounds',
                        '6-12 months: Uses sounds and simple gestures',
                        '12-18 months: Says first words',
                        '18-24 months: Combines words into phrases',
                        '24-36 months: Uses short sentences',
                        '3+ years: Engages in conversation',
                        'Speech-language pathologist can help if concerns exist'
                    ]
                },
                {
                    title: 'Motor Development',
                    content: 'Motor skills develop sequentially and support other development:',
                    tips: [
                        'Gross motor: Head control → sitting → standing → walking',
                        'Fine motor: Hand movements → grasping → pincer grip → dexterity',
                        '0-3 months: Reflexive movements',
                        '3-6 months: Reaching and grasping',
                        '6-12 months: Sitting and crawling',
                        '12-18 months: Standing and early walking',
                        '18-36 months: Running, climbing, increased coordination',
                        'Occupational/physical therapy can support motor development'
                    ]
                }
            ]
        }
    };

    return (
        <div>
            <div className="section-title">
                📚 Educational Resources
            </div>

            <div className="alert alert-info">
                <div className="alert-icon">ℹ️</div>
                <div className="alert-content">
                    <div className="alert-title">Resource Center</div>
                    <div className="alert-message">
                        This section provides educational information about autism spectrum disorder, 
                        support strategies, and resources for families. Always consult with qualified healthcare 
                        professionals for diagnosis and treatment recommendations.
                    </div>
                </div>
            </div>

            {/* Resource Categories */}
            {Object.entries(resources).map(([categoryKey, category]) => (
                <div key={categoryKey} className="card">
                    <div className="card-title">
                        {category.icon} {category.title}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '15px' }}>
                        {category.items.map((item, idx) => (
                            <div
                                key={idx}
                                onClick={() => setExpandedResource(
                                    expandedResource === `${categoryKey}-${idx}` ? null : `${categoryKey}-${idx}`
                                )}
                                style={{
                                    padding: '15px',
                                    background: 'var(--neutral-light)',
                                    borderRadius: 'var(--border-radius)',
                                    cursor: 'pointer',
                                    transition: 'var(--transition)',
                                    border: '2px solid transparent'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--primary-color)';
                                    e.currentTarget.style.background = '#f0f8f7';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'transparent';
                                    e.currentTarget.style.background = 'var(--neutral-light)';
                                }}
                            >
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <strong style={{ color: 'var(--text-primary)' }}>
                                        {item.title}
                                    </strong>
                                    <span style={{
                                        fontSize: '18px',
                                        transition: 'transform 0.3s'
                                    }}>
                                        {expandedResource === `${categoryKey}-${idx}` ? '▼' : '▶'}
                                    </span>
                                </div>

                                {expandedResource === `${categoryKey}-${idx}` && (
                                    <div style={{ marginTop: '15px', borderTop: '1px solid var(--neutral-medium)', paddingTop: '15px' }}>
                                        <p style={{ color: 'var(--text-secondary)', marginBottom: '15px', lineHeight: '1.6' }}>
                                            {item.content}
                                        </p>
                                        <ul style={{ color: 'var(--text-secondary)', paddingLeft: '20px', lineHeight: '1.8' }}>
                                            {item.tips.map((tip, tipIdx) => (
                                                <li key={tipIdx} style={{ marginBottom: '8px' }}>
                                                    {tip}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            {/* External Resources */}
            <div className="card">
                <div className="card-title">🔗 Recommended External Resources</div>
                <p style={{ marginBottom: '20px', color: 'var(--text-secondary)' }}>
                    These organizations and resources provide valuable information and support:
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
                    <div style={{ padding: '15px', background: '#e3f2fd', borderRadius: 'var(--border-radius)', borderLeft: '4px solid #5e92f3' }}>
                        <strong style={{ display: 'block', marginBottom: '8px', color: '#0d47a1' }}>
                            Autism Speaks
                        </strong>
                        <p style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>
                            Global autism advocacy organization with resources, research, and family support services.
                        </p>
                        <span style={{ fontSize: '12px', color: '#5e92f3', fontWeight: '600' }}>
                            www.autismspeaks.org
                        </span>
                    </div>

                    <div style={{ padding: '15px', background: '#f3e5f5', borderRadius: 'var(--border-radius)', borderLeft: '4px solid #ab47bc' }}>
                        <strong style={{ display: 'block', marginBottom: '8px', color: '#6a1b9a' }}>
                            The Autism Society
                        </strong>
                        <p style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>
                            Founded by parents, provides support, advocacy, and community resources.
                        </p>
                        <span style={{ fontSize: '12px', color: '#ab47bc', fontWeight: '600' }}>
                            www.autism-society.org
                        </span>
                    </div>

                    <div style={{ padding: '15px', background: '#e8f5e9', borderRadius: 'var(--border-radius)', borderLeft: '4px solid #66bb6a' }}>
                        <strong style={{ display: 'block', marginBottom: '8px', color: '#1b5e20' }}>
                            Autistic Self Advocacy Network
                        </strong>
                        <p style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>
                            Led by autistic adults, advocates for autism acceptance and neurodiversity.
                        </p>
                        <span style={{ fontSize: '12px', color: '#66bb6a', fontWeight: '600' }}>
                            www.autisticadvocacy.org
                        </span>
                    </div>

                    <div style={{ padding: '15px', background: '#fff3e0', borderRadius: 'var(--border-radius)', borderLeft: '4px solid #ffa726' }}>
                        <strong style={{ display: 'block', marginBottom: '8px', color: '#e65100' }}>
                            National Institute of Mental Health (NIMH)
                        </strong>
                        <p style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>
                            Research-based information about autism and related mental health conditions.
                        </p>
                        <span style={{ fontSize: '12px', color: '#ffa726', fontWeight: '600' }}>
                            www.nimh.nih.gov
                        </span>
                    </div>

                    <div style={{ padding: '15px', background: '#ffebee', borderRadius: 'var(--border-radius)', borderLeft: '4px solid #ef5350' }}>
                        <strong style={{ display: 'block', marginBottom: '8px', color: '#b71c1c' }}>
                            Centers for Disease Control (CDC)
                        </strong>
                        <p style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>
                            Evidence-based information about autism screening, diagnosis, and resources.
                        </p>
                        <span style={{ fontSize: '12px', color: '#ef5350', fontWeight: '600' }}>
                            www.cdc.gov/autism
                        </span>
                    </div>

                    <div style={{ padding: '15px', background: '#ede7f6', borderRadius: 'var(--border-radius)', borderLeft: '4px solid #7e57c2' }}>
                        <strong style={{ display: 'block', marginBottom: '8px', color: '#311b92' }}>
                            Local Resources
                        </strong>
                        <p style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>
                            Contact your local health department, school district, or pediatrician for region-specific resources.
                        </p>
                        <span style={{ fontSize: '12px', color: '#7e57c2', fontWeight: '600' }}>
                            Ask your doctor
                        </span>
                    </div>
                </div>
            </div>

            {/* Tips for Caregivers */}
            <div className="card">
                <div className="card-title">💡 Quick Tips for Caregivers</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
                    {[
                        { emoji: '🗣️', title: 'Clear Communication', desc: 'Use simple, direct language. Give clear instructions and expectations.' },
                        { emoji: '🔄', title: 'Routine Matters', desc: 'Establish predictable routines. Visual schedules help with transitions.' },
                        { emoji: '🎯', title: 'Strength-Based', desc: 'Focus on strengths and interests. Build confidence and positive experiences.' },
                        { emoji: '🕐', title: 'Breaks Matter', desc: 'Allow breaks and downtime. Respect sensory needs and energy levels.' },
                        { emoji: '📞', title: 'Ask for Help', desc: 'Reach out to professionals, family, and support groups when needed.' },
                        { emoji: '❤️', title: 'Be Patient', desc: 'Accept neurodiversity. Every autistic person is unique with own strengths.' }
                    ].map((tip, idx) => (
                        <div key={idx} style={{
                            padding: '15px',
                            background: 'linear-gradient(135deg, rgba(0,137,123,0.05), rgba(94,146,243,0.05))',
                            borderRadius: 'var(--border-radius)',
                            borderLeft: '4px solid var(--primary-color)'
                        }}>
                            <div style={{ fontSize: '24px', marginBottom: '8px' }}>{tip.emoji}</div>
                            <strong style={{ display: 'block', marginBottom: '5px', color: 'var(--primary-color)' }}>
                                {tip.title}
                            </strong>
                            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>
                                {tip.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
