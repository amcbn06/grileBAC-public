#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("back.in");
int n, p, x[10], nr;
bool comb;                              // false: aranjamente, true: combinari

int valid(int k)
{
    for (int i = 1; i < k; i++)
        if (x[i] == x[k]) return 0;     // elemente distincte
    if (comb && k > 1 && x[k] <= x[k - 1]) return 0;  // combinari: strict crescator
    return 1;
}

void back(int k)
{
    for (int v = 1; v <= n; v++)
    {
        x[k] = v;
        if (valid(k))
        {
            if (k == p)
            {
                nr++;
                for (int i = 1; i <= p; i++) cout << x[i] << " ";
                cout << "\n";
            }
            else back(k + 1);
        }
    }
}

int main()
{
    fin >> n >> p;                      // 1 <= p <= n <= 6
    cout << "aranjamente:\n";
    back(1);
    cout << "total: " << nr << "\n";
    nr = 0;
    comb = true;
    cout << "combinari:\n";
    back(1);
    cout << "total: " << nr << "\n";
    return 0;
}
