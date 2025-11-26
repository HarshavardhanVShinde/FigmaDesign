import React from 'react';
import { Box, Typography } from '@mui/material';

const DesignPage = () => {
    return (
        <div>
            <Box
                sx={{
                    width: '100%',
                    backgroundColor: '#FAFBFC',
                    minHeight: '100vh',
                    padding: { xs: '30px 20px', md: '50px 60px' },
                    textAlign: 'left',
                    boxSizing: 'border-box',
                    overflowX: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <Box sx={{ flex: 1 }}>
                    <Typography
                        sx={{
                            fontSize: { xs: '28px', sm: '34px', md: '40px' },
                            fontWeight: 700,
                            color: '#000',
                            lineHeight: 1.1,
                            marginBottom: { xs: '40px', md: '50px' },
                        }}
                    >
                        Ready to Transform SaaS
                        <br />
                        Chaos into Clarity?
                    </Typography>

                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: { xs: '16px', md: '24px' },
                        }}
                    >
                        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'stretch', md: 'flex-start' }, gap: { xs: '20px', md: '40px' } }}>
                            <Box sx={{ width: { xs: '100%', md: '30%' }, flex: { xs: '0 0 auto', md: '0 0 30%' }, backgroundColor: '#EDE9FE', borderRadius: '5px', padding: { xs: '12px', md: '0' }, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', height: { xs: '180px', md: '260px' } }} />
                            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: { md: '10px' }, flex: { xs: '1 1 auto', md: '1 1 65%' } }}>
                                <Typography sx={{ fontSize: { xs: '20px', md: '24px' }, fontWeight: 700, color: '#000', marginBottom: '12px', lineHeight: 1.2 }}>Streamline SaaS Spending & Renewals</Typography>
                                <Typography sx={{ fontSize: { xs: '14px', md: '15px' }, color: '#4b5563', fontWeight: 400, lineHeight: 1.6, marginBottom: '16px', maxWidth: { xs: '100%', md: '420px' } }}>Gain full visibility into every subscription and renewal to cut waste and stay in control.</Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: '6px', md: '8px' }, cursor: 'pointer', mt: { xs: '6px', md: '10px' } }}>
                                    <Typography sx={{ fontSize: { xs: '14px', md: '15px' }, fontWeight: 600, color: '#2563EB', display: 'inline-flex', alignItems: 'center', lineHeight: 1 }}>Learn More</Typography>
                                    <Box sx={{ width: { xs: '34px', md: '34px' }, height: { xs: '22px', md: '22px' }, borderRadius: '42%', backgroundColor: '#2563EB', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'inline-block', width: '16px', height: '16px' }}>
                                            <path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                        </svg>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                        <Box sx={{ width: '100%', px: { xs: '8px', md: '16px' }, borderBottom: '1px solid #e5e7eb', my: { xs: '8px', md: '12px' } }} />
                        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'stretch', md: 'flex-start' }, gap: { xs: '20px', md: '40px' } }}>
                            <Box sx={{ width: { xs: '100%', md: '30%' }, flex: { xs: '0 0 auto', md: '0 0 30%' }, backgroundColor: '#EDE9FE', borderRadius: '5px', padding: { xs: '12px', md: '0' }, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', height: { xs: '180px', md: '260px' } }} />
                            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: { md: '10px' }, flex: { xs: '1 1 auto', md: '1 1 65%' } }}>
                                <Typography sx={{ fontSize: { xs: '20px', md: '24px' }, fontWeight: 700, color: '#000', marginBottom: '12px', lineHeight: 1.2 }}>Vendor Onboarding</Typography>
                                <Typography sx={{ fontSize: { xs: '14px', md: '15px' }, color: '#4b5563', fontWeight: 400, lineHeight: 1.6, marginBottom: '16px', maxWidth: { xs: '100%', md: '420px' } }}>Centralize vendor approvals, certifications, and audits for effortless governance.</Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: '6px', md: '8px' }, cursor: 'pointer', mt: { xs: '6px', md: '10px' } }}>
                                    <Typography sx={{ fontSize: { xs: '14px', md: '15px' }, fontWeight: 600, color: '#2563EB', display: 'inline-flex', alignItems: 'center', lineHeight: 1 }}>Learn More</Typography>
                                    <Box sx={{ width: { xs: '34px', md: '34px' }, height: { xs: '22px', md: '22px' }, borderRadius: '42%', backgroundColor: '#2563EB', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'inline-block', width: '16px', height: '16px' }}>
                                            <path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                        </svg>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                        <Box sx={{ width: '100%', px: { xs: '8px', md: '16px' }, borderBottom: '1px solid #e5e7eb', my: { xs: '8px', md: '12px' } }} />

                        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'stretch', md: 'flex-start' }, gap: { xs: '20px', md: '40px' } }}>
                            <Box sx={{ width: { xs: '100%', md: '30%' }, flex: { xs: '0 0 auto', md: '0 0 30%' }, backgroundColor: '#EDE9FE', borderRadius: '5px', padding: { xs: '12px', md: '0' }, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', height: { xs: '180px', md: '260px' } }} />
                            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: { md: '10px' }, flex: { xs: '1 1 auto', md: '1 1 65%' } }}>
                                <Typography sx={{ fontSize: { xs: '20px', md: '24px' }, fontWeight: 700, color: '#000', marginBottom: '12px', lineHeight: 1.2 }}>Compliance Tracking</Typography>
                                <Typography sx={{ fontSize: { xs: '14px', md: '15px' }, color: '#4b5563', fontWeight: 400, lineHeight: 1.6, marginBottom: '16px', maxWidth: { xs: '100%', md: '420px' } }}>Centralize vendor approvals, certifications, and audits for effortless governance.</Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: '6px', md: '8px' }, cursor: 'pointer', mt: { xs: '6px', md: '10px' } }}>
                                    <Typography sx={{ fontSize: { xs: '14px', md: '15px' }, fontWeight: 600, color: '#2563EB', display: 'inline-flex', alignItems: 'center', lineHeight: 1 }}>Learn More</Typography>
                                    <Box sx={{ width: { xs: '34px', md: '34px' }, height: { xs: '22px', md: '22px' }, borderRadius: '42%', backgroundColor: '#2563EB', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'inline-block', width: '16px', height: '16px' }}>
                                            <path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                        </svg>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                        <Box sx={{ width: '100%', px: { xs: '8px', md: '16px' }, borderBottom: '1px solid #e5e7eb', my: { xs: '8px', md: '12px' } }} />

                        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'stretch', md: 'flex-start' }, gap: { xs: '20px', md: '40px' } }}>
                            <Box sx={{ width: { xs: '100%', md: '30%' }, flex: { xs: '0 0 auto', md: '0 0 30%' }, backgroundColor: '#EDE9FE', borderRadius: '5px', padding: { xs: '12px', md: '0' }, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', height: { xs: '180px', md: '260px' } }} />
                            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: { md: '10px' }, flex: { xs: '1 1 auto', md: '1 1 65%' } }}>
                                <Typography sx={{ fontSize: { xs: '20px', md: '24px' }, fontWeight: 700, color: '#000', marginBottom: '12px', lineHeight: 1.2 }}>Unify Spending, Invoice & Contracts</Typography>
                                <Typography sx={{ fontSize: { xs: '14px', md: '15px' }, color: '#4b5563', fontWeight: 400, lineHeight: 1.6, marginBottom: '16px', maxWidth: { xs: '100%', md: '420px' } }}>Gain full visibility into every subscription and renewal to cut waste and stay in control.</Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: '6px', md: '8px' }, cursor: 'pointer', mt: { xs: '6px', md: '10px' } }}>
                                    <Typography sx={{ fontSize: { xs: '14px', md: '15px' }, fontWeight: 600, color: '#2563EB', display: 'inline-flex', alignItems: 'center', lineHeight: 1 }}>Learn More</Typography>
                                    <Box sx={{ width: { xs: '34px', md: '34px' }, height: { xs: '22px', md: '22px' }, borderRadius: '42%', backgroundColor: '#2563EB', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'inline-block', width: '16px', height: '16px' }}>
                                            <path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                        </svg>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                        <Box sx={{ width: '100%', px: { xs: '8px', md: '16px' }, borderBottom: '1px solid #e5e7eb', my: { xs: '8px', md: '12px' } }} />

                        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'stretch', md: 'flex-start' }, gap: { xs: '20px', md: '40px' } }}>
                            <Box sx={{ width: { xs: '100%', md: '30%' }, flex: { xs: '0 0 auto', md: '0 0 30%' }, backgroundColor: '#EDE9FE', borderRadius: '5px', padding: { xs: '12px', md: '0' }, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', height: { xs: '180px', md: '260px' } }} />
                            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: { md: '10px' }, flex: { xs: '1 1 auto', md: '1 1 65%' } }}>
                                <Typography sx={{ fontSize: { xs: '20px', md: '24px' }, fontWeight: 700, color: '#000', marginBottom: '12px', lineHeight: 1.2 }}>Monitor & Optimize Cloud Spending</Typography>
                                <Typography sx={{ fontSize: { xs: '14px', md: '15px' }, color: '#4b5563', fontWeight: 400, lineHeight: 1.6, marginBottom: '16px', maxWidth: { xs: '100%', md: '420px' } }}>Track and reduce cloud costs across accounts, providers, and teams.</Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: '6px', md: '8px' }, cursor: 'pointer', mt: { xs: '6px', md: '10px' } }}>
                                    <Typography sx={{ fontSize: { xs: '14px', md: '15px' }, fontWeight: 600, color: '#2563EB', display: 'inline-flex', alignItems: 'center', lineHeight: 1 }}>Learn More</Typography>
                                    <Box sx={{ width: { xs: '34px', md: '34px' }, height: { xs: '22px', md: '22px' }, borderRadius: '42%', backgroundColor: '#2563EB', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'inline-block', width: '16px', height: '16px' }}>
                                            <path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                        </svg>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                        <Box sx={{ width: '100%', px: { xs: '8px', md: '16px' }, borderBottom: '1px solid #e5e7eb', my: { xs: '8px', md: '12px' } }} />

                        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'stretch', md: 'flex-start' }, gap: { xs: '20px', md: '40px' } }}>
                            <Box sx={{ width: { xs: '100%', md: '30%' }, flex: { xs: '0 0 auto', md: '0 0 30%' }, backgroundColor: '#EDE9FE', borderRadius: '5px', padding: { xs: '12px', md: '0' }, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', height: { xs: '180px', md: '260px' } }} />
                            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: { md: '10px' }, flex: { xs: '1 1 auto', md: '1 1 65%' } }}>
                                <Typography sx={{ fontSize: { xs: '20px', md: '24px' }, fontWeight: 700, color: '#000', marginBottom: '12px', lineHeight: 1.2 }}>Foster AI Innovation With Control</Typography>
                                <Typography sx={{ fontSize: { xs: '14px', md: '15px' }, color: '#4b5563', fontWeight: 400, lineHeight: 1.6, marginBottom: '16px', maxWidth: { xs: '100%', md: '420px' } }}>Empower teams to experiment with AI confidently while monitoring compliance and cost visibility.</Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: '6px', md: '8px' }, cursor: 'pointer', mt: { xs: '6px', md: '10px' } }}>
                                    <Typography sx={{ fontSize: { xs: '14px', md: '15px' }, fontWeight: 600, color: '#2563EB', display: 'inline-flex', alignItems: 'center', lineHeight: 1 }}>Learn More</Typography>
                                    <Box sx={{ width: { xs: '34px', md: '34px' }, height: { xs: '22px', md: '22px' }, borderRadius: '42%', backgroundColor: '#2563EB', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'inline-block', width: '16px', height: '16px' }}>
                                            <path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                        </svg>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </Box>

                </Box>

            </Box>
            <Box
                component="footer"
                sx={{
                    mt: { xs: 2, md: 4 },
                    backgroundColor: '#1848F0',
                    color: '#fff',
                    borderRadius: 0,
                    pt: { xs: 2, md: 2 },
                    pb: { xs: 4, md: 6 },
                    px: { xs: 3, md: 4 },
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    gap: { xs: 2, md: 4 },
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    width: { xs: 'calc(100% + 40px)', md: 'calc(100% + 120px)' },
                }}
            >
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxWidth: { xs: '100%', md: '60%' }, alignSelf: 'flex-start', pt: 0 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0 }}>
                        <Typography sx={{ fontWeight: 800, fontSize: { xs: '20px', md: '28px' }, letterSpacing: 0.5 }}>montro</Typography>
                        <Box sx={{ flex: 1 }} />
                        <Box sx={{ display: { xs: 'none', md: 'block' } }} />
                    </Box>

                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <Typography sx={{ fontSize: 13, color: 'rgba(255,255,255,0.95)' }}>
                            Montro: 51 Bracken Road, Sandyford, DUBLIN, D18CV48
                        </Typography>
                        <Typography sx={{ fontSize: 12, color: 'rgba(255,255,255,0.8)'}}>© 2024 Montro.io All rights reserved.</Typography>
                    </Box>
                </Box>

            </Box>

        </div>
    );
};

export default DesignPage;
