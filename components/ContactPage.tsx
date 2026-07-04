'use client';

import React, { JSX } from 'react';
import { ArrowRight, Instagram, Linkedin } from 'lucide-react';

export default function ContactPage(): JSX.Element {
    return (
        <div className="pt-32 pb-24 min-h-screen bg-white">
            <div className="px-6 md:px-12 max-w-[1600px] mx-auto z-20 mb-20 border-b border-gray-200 pb-16">
                <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-light text-gray-900 tracking-tight leading-none">
                    Contact Us
                </h1>
            </div>

            <div className="px-6 md:px-12 max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
                <div>
                    <h2 className="text-3xl font-light text-gray-900 mb-12 border-b border-gray-200 pb-4">Offices</h2>

                    <div className="space-y-16">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-sm font-semibold mb-4 uppercase tracking-widest">San Antonio Office</h3>
                                <address className="not-italic text-lg font-light text-gray-600 leading-relaxed mb-6">
                                    311 Third Street<br />
                                    San Antonio, TX 78205
                                </address>
                                <p className="text-lg font-light text-gray-600">P 210.227.3335</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-sm font-semibold mb-4 uppercase tracking-widest">Austin Office</h3>
                                <address className="not-italic text-lg font-light text-gray-600 leading-relaxed mb-6">
                                    1224 East 12th Street<br />
                                    Suite 412<br />
                                    Austin, TX 78702
                                </address>
                                <p className="text-lg font-light text-gray-600">P 512.373.3715</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-sm font-semibold mb-4 uppercase tracking-widest">Northwest Office</h3>
                                <address className="not-italic text-lg font-light text-gray-600 leading-relaxed mb-6">
                                    830 NE Holladay Street<br />
                                    Portland, OR 97232
                                </address>
                                <p className="text-lg font-light text-gray-600">P 503.121.0689</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-3xl font-light text-gray-900 mb-12 border-b border-gray-200 pb-4">Inquiries</h2>

                    <div className="space-y-12">
                        <div>
                            <h3 className="text-xl font-light text-gray-900 mb-2">Business Development Inquiries</h3>
                            <p className="text-lg font-light text-gray-600 mb-1">Mary Beth Lineberry</p>
                            <p className="text-sm uppercase tracking-widest font-semibold text-gray-400 mb-4">Director of Branding & Market Strategy</p>
                            <a href="mailto:mlineberry@lakeflato.com" className="group inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 hover:text-gray-500 hover:border-gray-500 transition-all">
                                <span>mlineberry@lakeflato.com</span>
                                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>

                        <div>
                            <h3 className="text-xl font-light text-gray-900 mb-2">Residential Inquiries</h3>
                            <p className="text-lg font-light text-gray-600 mb-1">Steve Raike</p>
                            <p className="text-sm uppercase tracking-widest font-semibold text-gray-400 mb-4">Partner</p>
                            <a href="mailto:sraike@lakeflato.com" className="group inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 hover:text-gray-500 hover:border-gray-500 transition-all">
                                <span>sraike@lakeflato.com</span>
                                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>

                        <div>
                            <h3 className="text-xl font-light text-gray-900 mb-4">Porch House Inquiries</h3>
                            <a href="mailto:porchhouse@lakeflato.com" className="group inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 hover:text-gray-500 hover:border-gray-500 transition-all">
                                <span>porchhouse@lakeflato.com</span>
                                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>

                        <div className="pt-8">
                            <h3 className="text-xl font-light text-gray-900 mb-6">General Inquiries & Media</h3>
                            <div className="flex space-x-6 text-gray-900">
                                <a href="#" className="flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold hover:opacity-60 transition-opacity"><Instagram size={20} strokeWidth={1.5} /> <span>Instagram</span></a>
                                <a href="#" className="flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold hover:opacity-60 transition-opacity"><Linkedin size={20} strokeWidth={1.5} /> <span>LinkedIn</span></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}