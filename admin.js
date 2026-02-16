/* =========================================
   Product $Peru — Admin Panel Logic (Public)
   Dashboard, Table, CSV Export
   ========================================= */

// ---- Supabase Init ----
const SUPABASE_URL = 'https://nxnugwocchbamumievef.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im54bnVnd29jY2hiYW11bWlldmVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEyNTI3OTIsImV4cCI6MjA4NjgyODc5Mn0.mAj2Y1lrYfD4Lam-sPc1b3OALyJAg_PSWrEPPbrl_NQ';

let supabaseClient = null;

function getSupabase() {
    if (supabaseClient) return supabaseClient;
    try {
        const lib = window.supabase || (window.Supabase && window.Supabase.createClient ? window.Supabase : null);
        if (lib && lib.createClient) {
            supabaseClient = lib.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        } else {
            console.error('Supabase library not found in window object.');
        }
    } catch (err) {
        console.error('Supabase init error:', err);
    }
    return supabaseClient;
}

// ---- State ----
let allLeads = [];

// ---- DOM Helpers ----
const $ = (id) => document.getElementById(id);

// ---- Init on DOMContentLoaded ----
document.addEventListener('DOMContentLoaded', () => {
    const leadsBody = $('leadsBody');
    const loadingOverlay = $('loadingOverlay');
    const filterFrom = $('filterFrom');
    const filterTo = $('filterTo');
    const applyFilterBtn = $('applyFilter');
    const clearFilterBtn = $('clearFilter');
    const exportCsvBtn = $('exportCsv');

    function showLoading(show) {
        if (loadingOverlay) loadingOverlay.classList.toggle('show', show);
    }

    function showToast(message, type = 'success') {
        const toast = $('toast');
        if (!toast) return;
        toast.textContent = message;
        toast.className = `toast toast-${type} show`;
        setTimeout(() => toast.classList.remove('show'), 4000);
    }

    // ---- Load Leads ----
    async function loadLeads(from = null, to = null) {
        const sb = getSupabase();
        if (!sb) {
            // Retry once if lib is not ready
            setTimeout(() => {
                if (getSupabase()) loadLeads(from, to);
            }, 1000);
            return;
        }

        showLoading(true);
        try {
            let query = sb.from('leads').select('*').order('created_at', { ascending: false });

            if (from) {
                query = query.gte('created_at', new Date(from).toISOString());
            }
            if (to) {
                const toDate = new Date(to);
                toDate.setDate(toDate.getDate() + 1);
                query = query.lt('created_at', toDate.toISOString());
            }

            const { data, error } = await query;

            if (error) {
                console.error('Load leads error:', error);
                showToast('Database error. Ensure SQL setup is run.', 'error');
                allLeads = [];
            } else {
                allLeads = data || [];
            }

            renderStats(allLeads);
            renderTable(allLeads);
        } catch (err) {
            console.error('Unexpected load error:', err);
            showToast('Failed to connect to Dashboard data.', 'error');
        }
        showLoading(false);
    }

    // ---- Render Stats ----
    function renderStats(leads) {
        const statTotal = $('statTotal');
        if (statTotal) statTotal.textContent = leads.length;

        const todayStr = new Date().toLocaleDateString('en-CA');
        const todayCount = leads.filter(l => {
            if (!l.created_at) return false;
            const leadDate = new Date(l.created_at).toLocaleDateString('en-CA');
            return leadDate === todayStr;
        }).length;
        const statToday = $('statToday');
        if (statToday) statToday.textContent = todayCount;

        // Top country
        const countryCounts = {};
        leads.forEach(l => {
            if (l.country) countryCounts[l.country] = (countryCounts[l.country] || 0) + 1;
        });
        const topCountry = Object.entries(countryCounts).sort((a, b) => b[1] - a[1])[0];
        const statCountry = $('statCountry');
        if (statCountry) {
            statCountry.textContent = topCountry ? topCountry[0] : '—';
            let countryDetail = statCountry.parentElement.querySelector('.stat-detail');
            if (topCountry) {
                if (!countryDetail) {
                    countryDetail = document.createElement('div');
                    countryDetail.className = 'stat-detail';
                    statCountry.parentElement.appendChild(countryDetail);
                }
                countryDetail.textContent = `${topCountry[1]} leads`;
            } else if (countryDetail) countryDetail.textContent = '';
        }

        // Top traffic source
        const sourceCounts = {};
        leads.forEach(l => {
            const src = l.utm_source || (l.referrer ? shortenUrl(l.referrer) : 'Direct');
            sourceCounts[src] = (sourceCounts[src] || 0) + 1;
        });
        const topSource = Object.entries(sourceCounts).sort((a, b) => b[1] - a[1])[0];
        const statSource = $('statSource');
        if (statSource) {
            statSource.textContent = topSource ? topSource[0] : '—';
            let sourceDetail = statSource.parentElement.querySelector('.stat-detail');
            if (topSource) {
                if (!sourceDetail) {
                    sourceDetail = document.createElement('div');
                    sourceDetail.className = 'stat-detail';
                    statSource.parentElement.appendChild(sourceDetail);
                }
                sourceDetail.textContent = `${topSource[1]} leads`;
            } else if (sourceDetail) sourceDetail.textContent = '';
        }
    }

    // ---- Render Table ----
    function renderTable(leads) {
        if (!leadsBody) return;
        if (!leads.length) {
            leadsBody.innerHTML = '<tr><td colspan="7" class="table-empty">No leads found.</td></tr>';
            return;
        }
        leadsBody.innerHTML = leads.map(l => {
            const date = l.created_at ? new Date(l.created_at).toLocaleDateString('en-US', {
                year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
            }) : '—';
            return `<tr>
                <td>${escapeHTML(l.name || '—')}</td>
                <td>${escapeHTML(l.email || '—')}</td>
                <td>${escapeHTML(l.country || '—')}</td>
                <td>${escapeHTML(l.product || '—')}</td>
                <td>${date}</td>
                <td>${escapeHTML(l.utm_source || '—')}</td>
                <td title="${escapeHTML(l.referrer || '')}">${escapeHTML(truncate(l.referrer, 30) || '—')}</td>
            </tr>`;
        }).join('');
    }

    // ---- Filters ----
    if (applyFilterBtn) applyFilterBtn.addEventListener('click', () => {
        loadLeads($('filterFrom').value || null, $('filterTo').value || null);
    });
    if (clearFilterBtn) clearFilterBtn.addEventListener('click', () => {
        $('filterFrom').value = '';
        $('filterTo').value = '';
        loadLeads();
    });

    // ---- CSV Export ----
    if (exportCsvBtn) exportCsvBtn.addEventListener('click', () => {
        if (!allLeads.length) { showToast('No data to export.', 'error'); return; }
        const headers = ['Name', 'Email', 'Phone', 'Country', 'Product', 'UTM Source', 'UTM Medium', 'UTM Campaign', 'Referrer', 'Date'];
        const rows = allLeads.map(l => [
            l.name || '', l.email || '', l.phone || '', l.country || '', l.product || '',
            l.utm_source || '', l.utm_medium || '', l.utm_campaign || '', l.referrer || '',
            l.created_at ? new Date(l.created_at).toISOString() : ''
        ]);
        const BOM = '\uFEFF';
        const csvContent = BOM + [headers.join(','), ...rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','))].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `product-peru-leads-${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        showToast('CSV exported successfully!', 'success');
    });

    function escapeHTML(str) {
        const div = document.createElement('div');
        div.appendChild(document.createTextNode(str));
        return div.innerHTML;
    }
    function truncate(str, len) { return (str && str.length > len) ? str.substring(0, len) + '…' : str; }
    function shortenUrl(url) { try { return new URL(url).hostname.replace('www.', ''); } catch { return url; } }

    // Start loading automatically
    loadLeads();
});
