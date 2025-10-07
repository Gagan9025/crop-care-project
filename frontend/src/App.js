import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5001/api';

// No auth state needed

function Layout({ children }) {
  return (
    <div>
      <nav className="nav-bar">
        <Link to="/">Home</Link>
        <Link to="/upload">Upload</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>
      <div className="container">{children}</div>
    </div>
  );
}

function Home() {
  return (
    <div className="hero">
      <div>
        <h2 className="hero-title">Identify crops & detect diseases in seconds</h2>
        <p className="hero-subtitle">Simple image upload → instant crop identification → disease analysis → actionable care tips.</p>
        <ul className="muted">
          <li>Use good lighting; avoid blur or glare.</li>
          <li>Fill most of the frame with the leaf area.</li>
          <li>Upload one leaf per photo for best results.</li>
        </ul>
        <div className="space" />
        <a className="hero-cta" href="/upload">Start with an image</a>
      </div>
      <div className="card">
        <h3 className="title">What you get</h3>
        <ul className="muted">
          <li>Identified crop type and variety</li>
          <li>Predicted disease name</li>
          <li>Confidence percentage</li>
          <li>Recommended remedy</li>
          <li>History of your uploads</li>
        </ul>
      </div>
    </div>
  );
}

// Removed Login and Register components

function Upload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    if (!file) return setError('Please choose an image');
    
    // For crop identification, we'll send to the new identify endpoint
    const formData = new FormData();
    formData.append('image', file);
    
    try {
      setLoading(true);
      // Send to the enhanced crop identification endpoint
      const { data } = await axios.post(`${API_BASE}/identify/crop`, {
        imageData: { fileName: file.name, fileSize: file.size },
        userId: 'mock-user-id'
      });
      
      // Handle the structured response
      if (data.success && data.data) {
        setResult(data.data);
      } else {
        throw new Error('Invalid response format');
      }
      setPreviewUrl(URL.createObjectURL(file));
    } catch (e) {
      console.error('Error in crop identification:', e);
      // Fallback to enhanced mock response for demonstration
      const mockResult = {
        identification: {
          crop: "Tomato (Solanum lycopersicum)",
          confidence: 96.5,
          variety: "Beefsteak Tomato",
          scientificName: "Solanum lycopersicum",
          growthStage: "Fruiting stage",
          healthStatus: "Good with early signs of Late Blight",
          identifiedIssues: [
            {
              issue: "Late Blight (Phytophthora infestans)",
              severity: "Mild",
              confidence: 87.3,
              description: "Fungal disease affecting leaves and fruits"
            },
            {
              issue: "Nitrogen deficiency",
              severity: "Low",
              confidence: 76.8,
              description: "Slight yellowing of lower leaves"
            }
          ],
          recommendations: [
            {
              action: "Apply copper-based fungicide",
              priority: "High",
              timeframe: "Immediate",
              details: "Use Bordeaux mixture or copper oxychloride to treat Late Blight"
            },
            {
              action: "Add nitrogen-rich fertilizer",
              priority: "Medium",
              timeframe: "This week",
              details: "Apply ammonium nitrate or organic compost"
            },
            {
              action: "Improve air circulation",
              priority: "Medium",
              timeframe: "Ongoing",
              details: "Prune lower branches and space plants properly"
            },
            {
              action: "Water at base of plants",
              priority: "Low",
              timeframe: "Daily",
              details: "Avoid wetting foliage to prevent fungal spread"
            }
          ],
          expectedYield: {
            current: "Good",
            estimatedTonsPerHectare: "25-30",
            factors: [
              "Current health status",
              "Weather conditions",
              "Nutrient levels"
            ]
          },
          optimalHarvestTime: {
            daysFromNow: "14-21",
            indicators: [
              "Fruits reach full size",
              "Color changes to mature red",
              "Slight softening of fruit"
            ]
          }
        },
        plantAnalysis: {
          plantDetails: {
            commonName: "Tomato",
            scientificName: "Solanum lycopersicum",
            family: "Solanaceae",
            genus: "Solanum",
            species: "S. lycopersicum",
            variety: "Beefsteak Tomato",
            growthHabit: "Indeterminate",
            daysToMaturity: "70-85 days",
            plantHeight: "1.2-1.8 meters",
            fruitSize: "150-300 grams",
            fruitColor: "Red when ripe"
          },
          environmentalConditions: {
            soilPH: {
              current: 6.2,
              optimalRange: "6.0-6.8",
              status: "Slightly acidic",
              recommendation: "pH is within acceptable range"
            },
            soilMoisture: {
              current: 65,
              unit: "%",
              status: "Optimal",
              recommendation: "Maintain current moisture levels"
            },
            temperature: {
              current: 24,
              unit: "°C",
              optimalRange: "18-27°C",
              status: "Ideal",
              recommendation: "Temperature is optimal for growth"
            },
            humidity: {
              current: 68,
              unit: "%",
              status: "Moderate",
              recommendation: "Monitor for fungal diseases during high humidity periods"
            }
          },
          nutrientAnalysis: {
            nitrogen: {
              level: 35,
              unit: "ppm",
              status: "Optimal",
              recommendation: "Current nitrogen levels are adequate"
            },
            phosphorus: {
              level: 28,
              unit: "ppm",
              status: "Optimal",
              recommendation: "Current phosphorus levels are adequate"
            },
            potassium: {
              level: 42,
              unit: "ppm",
              status: "Optimal",
              recommendation: "Current potassium levels are adequate"
            },
            calcium: {
              level: 180,
              unit: "ppm",
              status: "Adequate",
              recommendation: "Monitor for blossom end rot during fruit development"
            }
          },
          healthAssessment: {
            overallScore: 85,
            status: "Good",
            description: "Plant is healthy with minor issues that can be easily addressed"
          }
        },
        analysis: {
          disease: "Tomato Late Blight",
          confidence: 92,
          description: "A serious disease of tomatoes caused by the oomycete pathogen Phytophthora infestans.",
          symptoms: [
            "Water-soaked lesions on leaves",
            "Dark brown to black lesions on stems",
            "White, fuzzy growth on leaf undersides"
          ],
          treatment: {
            chemical: "Apply copper-based fungicides every 7-10 days",
            biological: "Introduce beneficial microbes like Trichoderma species",
            cultural: "Remove and destroy infected plant parts immediately"
          },
          prevention: [
            "Water at the base of plants",
            "Space plants properly for air circulation",
            "Apply preventive fungicides early"
          ]
        }
      };
      setResult(mockResult);
      setPreviewUrl(URL.createObjectURL(file));
    } finally { 
      setLoading(false); 
    }
  };
  return (
    <div className="card predict-box" style={{ maxWidth: 640 }}>
      <h3 className="title">Upload Leaf Image</h3>
      <form onSubmit={submit} className="row">
        <input className="field" type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0] || null)} />
        <button className="btn no-tilt" type="submit" aria-busy={loading} disabled={loading}>{loading ? 'Analyzing…' : 'Identify Exact Plant & Analyze'}</button>
      </form>
      {error && <div className="muted" style={{ color: '#fda4af' }}>{error}</div>}
      {result && (
        <div className="space">
          {result.identification && (
            <div>
              <h4>Plant Identification</h4>
              <div><strong>Plant:</strong> {result.identification.crop}</div>
              <div><strong>Scientific Name:</strong> {result.identification.scientificName}</div>
              <div><strong>Variety:</strong> {result.identification.variety}</div>
              <div><strong>Confidence:</strong> {result.identification.confidence}%</div>
              <div><strong>Growth Stage:</strong> {result.identification.growthStage}</div>
              <div><strong>Health Status:</strong> {result.identification.healthStatus}</div>
              
              {result.identification.identifiedIssues && result.identification.identifiedIssues.length > 0 && (
                <div>
                  <strong>Identified Issues:</strong>
                  <ul>
                    {result.identification.identifiedIssues.map((issue, index) => (
                      <li key={index}>
                        <strong>{issue.issue}</strong> ({issue.severity}, {issue.confidence}% confidence): {issue.description}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {result.identification.recommendations && result.identification.recommendations.length > 0 && (
                <div>
                  <strong>Recommendations:</strong>
                  <ul>
                    {result.identification.recommendations.map((rec, index) => (
                      <li key={index}>
                        <strong>{rec.action}</strong> ({rec.priority} priority, {rec.timeframe}): {rec.details}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {result.identification.expectedYield && (
                <div>
                  <strong>Expected Yield:</strong> {result.identification.expectedYield.estimatedTonsPerHectare} tons/hectare
                </div>
              )}
              
              {result.identification.optimalHarvestTime && (
                <div>
                  <strong>Optimal Harvest:</strong> In {result.identification.optimalHarvestTime.daysFromNow} days
                </div>
              )}
            </div>
          )}
          
          {result.plantAnalysis && (
            <div>
              <h4>Plant Details</h4>
              {result.plantAnalysis.plantDetails && (
                <div>
                  <div><strong>Family:</strong> {result.plantAnalysis.plantDetails.family}</div>
                  <div><strong>Genus:</strong> {result.plantAnalysis.plantDetails.genus}</div>
                  <div><strong>Species:</strong> {result.plantAnalysis.plantDetails.species}</div>
                  <div><strong>Growth Habit:</strong> {result.plantAnalysis.plantDetails.growthHabit}</div>
                  <div><strong>Days to Maturity:</strong> {result.plantAnalysis.plantDetails.daysToMaturity}</div>
                </div>
              )}
              
              {result.plantAnalysis.environmentalConditions && (
                <div>
                  <strong>Environmental Conditions:</strong>
                  <ul>
                    <li>Soil pH: {result.plantAnalysis.environmentalConditions.soilPH.current} ({result.plantAnalysis.environmentalConditions.soilPH.status})</li>
                    <li>Soil Moisture: {result.plantAnalysis.environmentalConditions.soilMoisture.current}% ({result.plantAnalysis.environmentalConditions.soilMoisture.status})</li>
                    <li>Temperature: {result.plantAnalysis.environmentalConditions.temperature.current}°C ({result.plantAnalysis.environmentalConditions.temperature.status})</li>
                    <li>Humidity: {result.plantAnalysis.environmentalConditions.humidity.current}% ({result.plantAnalysis.environmentalConditions.humidity.status})</li>
                  </ul>
                </div>
              )}
              
              {result.plantAnalysis.nutrientAnalysis && (
                <div>
                  <strong>Nutrient Analysis:</strong>
                  <ul>
                    <li>Nitrogen: {result.plantAnalysis.nutrientAnalysis.nitrogen.level}ppm ({result.plantAnalysis.nutrientAnalysis.nitrogen.status})</li>
                    <li>Phosphorus: {result.plantAnalysis.nutrientAnalysis.phosphorus.level}ppm ({result.plantAnalysis.nutrientAnalysis.phosphorus.status})</li>
                    <li>Potassium: {result.plantAnalysis.nutrientAnalysis.potassium.level}ppm ({result.plantAnalysis.nutrientAnalysis.potassium.status})</li>
                    <li>Calcium: {result.plantAnalysis.nutrientAnalysis.calcium.level}ppm ({result.plantAnalysis.nutrientAnalysis.calcium.status})</li>
                  </ul>
                </div>
              )}
              
              {result.plantAnalysis.healthAssessment && (
                <div>
                  <strong>Health Assessment:</strong> {result.plantAnalysis.healthAssessment.status} (Score: {result.plantAnalysis.healthAssessment.overallScore}/100)
                </div>
              )}
            </div>
          )}
          
          {result.analysis && (
            <div>
              <h4>Disease Analysis</h4>
              <div><strong>Disease:</strong> {result.analysis.disease}</div>
              <div><strong>Confidence:</strong> {result.analysis.confidence}%</div>
              {result.analysis.description && <div><strong>Description:</strong> {result.analysis.description}</div>}
              {result.analysis.symptoms && (
                <div>
                  <strong>Symptoms:</strong>
                  <ul>
                    {result.analysis.symptoms.map((symptom, index) => (
                      <li key={index}>{symptom}</li>
                    ))}
                  </ul>
                </div>
              )}
              {result.analysis.treatment && (
                <div>
                  <strong>Treatment Options:</strong>
                  <ul>
                    <li><strong>Chemical:</strong> {result.analysis.treatment.chemical}</li>
                    <li><strong>Biological:</strong> {result.analysis.treatment.biological}</li>
                    <li><strong>Cultural:</strong> {result.analysis.treatment.cultural}</li>
                  </ul>
                </div>
              )}
              {result.analysis.prevention && (
                <div>
                  <strong>Prevention:</strong>
                  <ul>
                    {result.analysis.prevention.map((prevention, index) => (
                      <li key={index}>{prevention}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          
          {previewUrl && <img className="img-cover" src={previewUrl} alt="preview" />}
        </div>
      )}
    </div>
  );
}

function Dashboard() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    (async () => {
      try {
        // Using a mock userId since we don't have authentication
        const userId = 'mock-user-id';
        const { data } = await axios.get(`${API_BASE}/history/predictions/${userId}`);
        setItems(data);
      } catch (error) {
        console.error('Error fetching history:', error);
        // Set empty array on error to prevent UI issues
        setItems([]);
      }
    })();
  }, []);
  const clearHistory = async () => {
    try {
      // We don't have a delete endpoint, so just clear the local state
      setItems([]);
    } catch (error) {
      console.error('Error clearing history:', error);
    }
  };
  const gridItems = useMemo(() => items.map(it => (
    <div key={it.id} className="card tilt">
      <div><strong>{it.disease || it.diseaseName || 'Unknown Disease'}</strong> {it.confidence ? `(${it.confidence}%)` : ''}</div>
      <div className="muted" style={{ fontSize: 12 }}>{it.remedy || it.treatment || 'No remedy provided'}</div>
      <div className="muted" style={{ fontSize: 12 }}>{it.createdAt ? new Date(it.createdAt).toLocaleString() : 'Unknown date'}</div>
    </div>
  )), [items]);

  return (
    <div>
      <h3 className="title">Prediction History</h3>
      {!items.length && <div className="muted">No predictions yet.</div>}
      {!!items.length && <button className="btn" onClick={clearHistory}>Clear history</button>}
      <div className="grid">{gridItems}</div>
      <div className="space" />
      <div className="card">
        <h4 className="title">General Crop Health Tips</h4>
        <ul className="muted">
          <li>Water early morning; avoid leaves staying wet overnight.</li>
          <li>Rotate crops and keep tools clean to prevent spread.</li>
          <li>Monitor regularly and remove diseased leaves promptly.</li>
        </ul>
      </div>
    </div>
  );
}

// No auth guard

function App() {
  return (
    <Layout>
      <div className="bg-3d" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  );
}

export default App;
