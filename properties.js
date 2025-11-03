
        // Property Management JavaScript
        class PropertyManager {
            constructor() {
                this.properties = [];
                this.filteredProperties = [];
                this.currentPage = 1;
                this.itemsPerPage = 8;
                this.filters = {
                    search: '',
                    status: '',
                    type: ''
                };
                this.init();
            }

            init() {
                this.bindEvents();
                this.loadSampleData();
                this.renderProperties();
                this.updateStats();
            }

            bindEvents() {
                // Search and filters
                document.getElementById('searchProperties').addEventListener('input', (e) => {
                    this.filters.search = e.target.value;
                    this.applyFilters();
                });

                document.getElementById('statusFilter').addEventListener('change', (e) => {
                    this.filters.status = e.target.value;
                    this.applyFilters();
                });

                document.getElementById('typeFilter').addEventListener('change', (e) => {
                    this.filters.type = e.target.value;
                    this.applyFilters();
                });

                document.getElementById('clearFilters').addEventListener('click', () => {
                    this.clearFilters();
                });

                // Pagination
                document.getElementById('prevPage').addEventListener('click', () => this.previousPage());
                document.getElementById('nextPage').addEventListener('click', () => this.nextPage());

                // Add property buttons
                document.getElementById('addPropertyBtn').addEventListener('click', () => this.addProperty());
                document.getElementById('addFirstProperty').addEventListener('click', () => this.addProperty());
            }

            loadSampleData() {
                // Sample property data
                this.properties = [
                    {
                        id: 1,
                        name: "Luxury Beach Villa",
                        location: "Malibu, CA",
                        price: 450,
                        type: "villa",
                        status: "active",
                        bedrooms: 4,
                        bathrooms: 3,
                        maxGuests: 8,
                        images: ["https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"],
                        occupancyRate: 85,
                        totalBookings: 42,
                        monthlyRevenue: 12500,
                        isOccupied: true
                    },
                    {
                        id: 2,
                        name: "Downtown Modern Apartment",
                        location: "New York, NY",
                        price: 180,
                        type: "apartment",
                        status: "active",
                        bedrooms: 2,
                        bathrooms: 1,
                        maxGuests: 4,
                        images: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"],
                        occupancyRate: 92,
                        totalBookings: 67,
                        monthlyRevenue: 8900,
                        isOccupied: false
                    },
                    {
                        id: 3,
                        name: "Mountain View Cabin",
                        location: "Aspen, CO",
                        price: 220,
                        type: "cabin",
                        status: "active",
                        bedrooms: 3,
                        bathrooms: 2,
                        maxGuests: 6,
                        images: ["https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"],
                        occupancyRate: 78,
                        totalBookings: 34,
                        monthlyRevenue: 6200,
                        isOccupied: true
                    },
                    {
                        id: 4,
                        name: "City Center Loft",
                        location: "Chicago, IL",
                        price: 150,
                        type: "apartment",
                        status: "maintenance",
                        bedrooms: 1,
                        bathrooms: 1,
                        maxGuests: 2,
                        images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"],
                        occupancyRate: 65,
                        totalBookings: 28,
                        monthlyRevenue: 4200,
                        isOccupied: false
                    },
                    {
                        id: 5,
                        name: "Suburban Family Home",
                        location: "Austin, TX",
                        price: 280,
                        type: "house",
                        status: "active",
                        bedrooms: 4,
                        bathrooms: 2,
                        maxGuests: 8,
                        images: ["https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"],
                        occupancyRate: 88,
                        totalBookings: 51,
                        monthlyRevenue: 11200,
                        isOccupied: false
                    },
                    {
                        id: 6,
                        name: "Lakeside Retreat",
                        location: "Lake Tahoe, CA",
                        price: 320,
                        type: "house",
                        status: "inactive",
                        bedrooms: 3,
                        bathrooms: 2,
                        maxGuests: 6,
                        images: ["https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"],
                        occupancyRate: 45,
                        totalBookings: 19,
                        monthlyRevenue: 3800,
                        isOccupied: false
                    }
                ];
                
                this.filteredProperties = [...this.properties];
            }

            updateStats() {
                const activeProperties = this.properties.filter(p => p.status === 'active').length;
                const occupiedProperties = this.properties.filter(p => p.isOccupied).length;
                const monthlyRevenue = this.properties.reduce((sum, prop) => sum + prop.monthlyRevenue, 0);
                const occupancyRate = this.properties.length > 0 ? 
                    Math.round(this.properties.reduce((sum, prop) => sum + prop.occupancyRate, 0) / this.properties.length) : 0;

                document.getElementById('activeProperties').textContent = activeProperties;
                document.getElementById('occupiedProperties').textContent = occupiedProperties;
                document.getElementById('monthlyRevenue').textContent = `$${monthlyRevenue.toLocaleString()}`;
                document.getElementById('occupancyRate').textContent = `${occupancyRate}%`;
            }

            applyFilters() {
                this.currentPage = 1;
                this.filterProperties();
                this.renderProperties();
            }

            filterProperties() {
                this.filteredProperties = this.properties.filter(property => {
                    const matchesSearch = !this.filters.search || 
                        property.name.toLowerCase().includes(this.filters.search.toLowerCase()) ||
                        property.location.toLowerCase().includes(this.filters.search.toLowerCase());
                    
                    const matchesStatus = !this.filters.status || property.status === this.filters.status;
                    const matchesType = !this.filters.type || property.type === this.filters.type;
                    
                    return matchesSearch && matchesStatus && matchesType;
                });
            }

            clearFilters() {
                document.getElementById('searchProperties').value = '';
                document.getElementById('statusFilter').value = '';
                document.getElementById('typeFilter').value = '';
                
                this.filters = { search: '', status: '', type: '' };
                this.applyFilters();
            }

            getPaginatedProperties() {
                const start = (this.currentPage - 1) * this.itemsPerPage;
                const end = start + this.itemsPerPage;
                return this.filteredProperties.slice(start, end);
            }

            renderProperties() {
                const grid = document.getElementById('propertiesGrid');
                const paginatedProperties = this.getPaginatedProperties();

                if (paginatedProperties.length === 0) {
                    this.showEmptyState();
                    grid.innerHTML = '';
                } else {
                    this.hideEmptyState();
                    grid.innerHTML = paginatedProperties.map(property => this.createPropertyCard(property)).join('');
                }

                this.updatePagination();
                this.attachPropertyCardEvents();
            }

            createPropertyCard(property) {
                return `
                    <div class="property-card" data-property-id="${property.id}">
                        <div class="property-image">
                            <img src="${property.images[0]}" alt="${property.name}">
                            <span class="property-badge badge-${property.status}">${this.formatStatus(property.status)}</span>
                        </div>
                        <div class="property-content">
                            <div class="property-header">
                                <div class="property-title">
                                    <h3>${property.name}</h3>
                                    <div class="property-location">
                                        <i class="fas fa-map-marker-alt"></i>
                                        <span>${property.location}</span>
                                    </div>
                                </div>
                                <div class="property-price">
                                    <div class="price-amount">$${property.price}</div>
                                    <div class="price-period">per night</div>
                                </div>
                            </div>
                            
                            <div class="property-features">
                                <div class="feature">
                                    <i class="fas fa-bed"></i>
                                    <span>${property.bedrooms} beds</span>
                                </div>
                                <div class="feature">
                                    <i class="fas fa-bath"></i>
                                    <span>${property.bathrooms} baths</span>
                                </div>
                                <div class="feature">
                                    <i class="fas fa-users"></i>
                                    <span>${property.maxGuests} guests</span>
                                </div>
                            </div>
                            
                            <div class="property-stats">
                                <div class="stat">
                                    <span class="stat-value">${property.occupancyRate}%</span>
                                    <span class="stat-label">Occupancy</span>
                                </div>
                                <div class="stat">
                                    <span class="stat-value">${property.totalBookings}</span>
                                    <span class="stat-label">Bookings</span>
                                </div>
                                <div class="stat">
                                    <span class="stat-value">$${property.monthlyRevenue}</span>
                                    <span class="stat-label">Revenue</span>
                                </div>
                            </div>
                            
                            <div class="property-actions">
                                <button class="btn btn-secondary view-property">
                                    <i class="fas fa-eye"></i> View
                                </button>
                                <button class="btn btn-primary edit-property">
                                    <i class="fas fa-edit"></i> Edit
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }

            attachPropertyCardEvents() {
                document.querySelectorAll('.property-card').forEach(card => {
                    const propertyId = parseInt(card.dataset.propertyId);
                    
                    card.querySelector('.view-property').addEventListener('click', (e) => {
                        e.stopPropagation();
                        this.viewProperty(propertyId);
                    });
                    
                    card.querySelector('.edit-property').addEventListener('click', (e) => {
                        e.stopPropagation();
                        this.editProperty(propertyId);
                    });
                    
                    card.addEventListener('click', () => {
                        this.viewProperty(propertyId);
                    });
                });
            }

            viewProperty(propertyId) {
                const property = this.properties.find(p => p.id === propertyId);
                if (property) {
                    alert(`Viewing property: ${property.name}\nLocation: ${property.location}\nStatus: ${this.formatStatus(property.status)}`);
                    // In a real app, you would open a modal or navigate to a details page
                }
            }

            editProperty(propertyId) {
                const property = this.properties.find(p => p.id === propertyId);
                if (property) {
                    alert(`Editing property: ${property.name}`);
                    // In a real app, you would open an edit form
                }
            }

            addProperty() {
                alert('Opening property creation form...');
                // In a real app, you would open a modal or navigate to an add property page
            }

            previousPage() {
                if (this.currentPage > 1) {
                    this.currentPage--;
                    this.renderProperties();
                }
            }

            nextPage() {
                const totalPages = Math.ceil(this.filteredProperties.length / this.itemsPerPage);
                
                if (this.currentPage < totalPages) {
                    this.currentPage++;
                    this.renderProperties();
                }
            }

            updatePagination() {
                const totalPages = Math.ceil(this.filteredProperties.length / this.itemsPerPage);
                const pageInfo = document.getElementById('pageInfo');
                const prevBtn = document.getElementById('prevPage');
                const nextBtn = document.getElementById('nextPage');

                pageInfo.textContent = `Page ${this.currentPage} of ${totalPages}`;
                prevBtn.disabled = this.currentPage === 1;
                nextBtn.disabled = this.currentPage === totalPages || totalPages === 0;
            }

            formatStatus(status) {
                const statusMap = {
                    'active': 'Active',
                    'inactive': 'Inactive',
                    'maintenance': 'Maintenance'
                };
                return statusMap[status] || status;
            }

            showEmptyState() {
                document.getElementById('emptyState').style.display = 'block';
                document.getElementById('propertiesGrid').style.display = 'none';
            }

            hideEmptyState() {
                document.getElementById('emptyState').style.display = 'none';
                document.getElementById('propertiesGrid').style.display = 'grid';
            }
        }

        // Initialize the property manager when the page loads
        document.addEventListener('DOMContentLoaded', () => {
            new PropertyManager();
        });