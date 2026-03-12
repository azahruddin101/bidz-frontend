import React from 'react';
import { ShieldAlert, Award, Layers, Handshake, AlertTriangle, Box, ShieldCheck, CheckCircle, FileText, Clock, FileSignature, Target, FileKey, FileLock, FileBadge } from 'lucide-react';

export const baseTools = [
    { id: 'non_blacklist', title: 'Non Blacklist Certificate', desc: 'Declaration confirming the bidder is not blacklisted or debarred.', icon: <ShieldAlert className="w-6 h-6" /> },
    { id: 'make_in_india', title: 'Make In India Certificate', desc: 'Self-certification supporting Make in India initiative.', icon: <Award className="w-6 h-6" /> },
    { id: 'escalation_matrix', title: 'Escalation Matrix', desc: 'Company contact details for addressing issues or escalations.', icon: <Layers className="w-6 h-6" /> },
    { id: 'non_relation', title: 'Non Relation Undertaking', desc: 'Declaring no relationship between bidder and tender authority.', icon: <Handshake className="w-6 h-6" /> },
    { id: 'non_conviction', title: 'Non Conviction Certificate', desc: 'Confirming the bidder firm has not been convicted for offenses.', icon: <AlertTriangle className="w-6 h-6" /> },
    { id: 'financial_standing', title: 'Financial Standing', desc: 'Declaration of financial capability of the bidder.', icon: <Box className="w-6 h-6" /> },
    { id: 'bid_security', title: 'Bid Security Declaration', desc: 'Compliance with bid security requirements of the tender.', icon: <ShieldCheck className="w-6 h-6" /> },
    { id: 'warranty_declaration', title: 'Warranty Declaration', desc: 'Statement ensuring the warranty of products/services.', icon: <CheckCircle className="w-6 h-6" /> },
    { id: 'msme_emd', title: 'MSME EMD Exemption', desc: 'Request letter for EMD exemption for MSMEs.', icon: <FileText className="w-6 h-6" /> },
    { id: 'msme_turnover', title: 'MSME Turnover Exemption', desc: 'Exemption from turnover/experience criteria based on MSME.', icon: <Clock className="w-6 h-6" /> },
    { id: 'bid_terms', title: 'Bid Terms & Conditions', desc: 'Acceptance of all terms and technical requirements.', icon: <FileSignature className="w-6 h-6" /> },
    { id: 'land_border', title: 'Land Border Declaration', desc: 'Compliance regarding sharing land borders with India.', icon: <Target className="w-6 h-6" /> },
    { id: 'oem_authorization', title: 'OEM Authorization', desc: 'Authorization letter from OEM for bidding as a reseller.', icon: <FileKey className="w-6 h-6" /> },
    { id: 'lowest_price', title: 'Lowest Price Declaration', desc: 'Declaring the quoted price is the lowest offered.', icon: <FileLock className="w-6 h-6" /> },
    { id: 'mrp_declaration', title: 'MRP Declaration', desc: 'Official certificate stating the Maximum Retail Price.', icon: <FileBadge className="w-6 h-6" /> },
];

export const toolsData = baseTools.flatMap(tool => [
    { ...tool, id: `${tool.id}_1`, templateTitle: 'Template 1' },
    { ...tool, id: `${tool.id}_2`, templateTitle: 'Template 2' },
    { ...tool, id: `${tool.id}_3`, templateTitle: 'Template 3' },
]);
